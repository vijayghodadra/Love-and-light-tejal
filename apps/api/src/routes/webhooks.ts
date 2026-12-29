import { Router, Request, Response, NextFunction } from 'express';
import { db } from '@premium-coaching/db';
import { orders, enrollments, products, cohorts } from '@premium-coaching/db/schema';
import { constructWebhookEvent, retrieveSession } from '../services/stripe';
import { sendEmail } from '../services/email';
import { AppError } from '../middleware/errorHandler';

const router = Router();

// Stripe webhook handler
router.post('/stripe', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const sig = req.headers['stripe-signature'] as string;
    const payload = req.body;

    let event;

    try {
      event = constructWebhookEvent(payload, sig);
    } catch (err: any) {
      console.error('Webhook signature verification failed:', err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    // Handle the event
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object;
        
        // Update order status
        const order = await db.query.orders.findFirst({
          where: (orders: any, { eq }: any) => eq(orders.stripeSessionId, session.id),
        });

        if (order) {
          await db.update(orders)
            .set({
              status: 'completed',
              stripePaymentIntentId: session.payment_intent as string,
              completedAt: new Date(),
            })
            .where(({ id }: any) => id === order.id);

          const user = await db.query.users.findById(order.userId);

          if (user) {
            // Handle enrollment or product purchase
            const metadata = session.metadata || {};

            if (metadata.type === 'enrollment' && metadata.cohortId) {
              // Create enrollment
              await db.insert(enrollments).values({
                userId: order.userId,
                cohortId: metadata.cohortId,
                programId: metadata.programId,
                tierId: metadata.tierId,
                status: 'active',
                stripePaymentIntentId: session.payment_intent as string,
                amountPaid: order.total,
              });

              // Update cohort enrolled count
              await db.update(cohorts)
                .set({ enrolledCount: db.raw('enrolled_count + 1') })
                .where(({ id }: any) => id === metadata.cohortId);

              // Send confirmation email
              await sendEmail({
                to: user.email,
                subject: 'Enrollment Confirmed - Premium Coaching',
                type: 'payment_confirmation',
                data: {
                  name: user.firstName,
                  amount: order.total,
                  product: 'Group Coaching Program',
                },
              });
            } else if (metadata.type === 'product' && metadata.productId) {
              // Handle product purchase - add to user's library
              // This would be implemented based on product type
            }
          }
        }
        break;
      }

      case 'payment_intent.payment_failed': {
        const paymentIntent = event.data.object;
        
        // Update order status
        await db.update(orders)
          .set({ status: 'failed' })
          .where(({ stripePaymentIntentId }: any) => stripePaymentIntentId === paymentIntent.id);
        break;
      }

      case 'charge.refunded': {
        const charge = event.data.object;
        
        // Update order and enrollment status
        const order = await db.query.orders.findFirst({
          where: (orders: any, { eq }: any) => eq(orders.stripePaymentIntentId, charge.payment_intent),
        });

        if (order) {
          await db.update(orders)
            .set({ status: 'refunded' })
            .where(({ id }: any) => id === order.id);

          // Update enrollment if exists
          if (order.userId) {
            await db.update(enrollments)
              .set({ status: 'refunded' })
              .where(({ userId }: any) => userId === order.userId);
          }
        }
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    res.json({ received: true });
  } catch (error) {
    next(error);
  }
});

// Health check for webhooks
router.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', webhook: 'stripe' });
});

export default router;
