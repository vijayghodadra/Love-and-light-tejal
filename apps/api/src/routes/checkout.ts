import { Router, Request, Response, NextFunction } from 'express';
import { db } from '@premium-coaching/db';
import { orders, orderItems, enrollments, products, cohorts } from '@premium-coaching/db/schema';
import { AppError } from '../middleware/errorHandler';
import { authenticate, AuthRequest } from '../middleware/auth';
import { createCheckoutSession } from '../services/stripe';

const router = Router();

// Create checkout session for program enrollment
router.post('/create-session', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { programId, tierId, cohortId } = req.body;
    const userId = req.user!.userId;

    // Get user
    const user = await db.query.users.findById(userId);
    if (!user) {
      throw new AppError('User not found', 404);
    }

    // Get cohort details
    const cohort = await db.query.cohorts.findFirst({
      where: (cohorts, { eq }) => eq(cohorts.id, cohortId),
    });

    if (!cohort) {
      throw new AppError('Cohort not found', 404);
    }

    if (cohort.enrolledCount >= cohort.capacity) {
      throw new AppError('Cohort is full', 400);
    }

    // Get tier price
    const tiers = await db.query.programTiers.findFirst({
      where: (tiers: any, { eq }: any) => eq(tiers.id, tierId),
    });

    if (!tiers) {
      throw new AppError('Tier not found', 404);
    }

    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';

    // Create Stripe checkout session
    const session = await createCheckoutSession({
      userId,
      email: user.email,
      items: [{
        name: `Program Enrollment - ${cohort.name}`,
        description: tiers.description || `${tiers.sessions} sessions, ${tiers.duration} months`,
        price: tiers.price,
        quantity: 1,
      }],
      successUrl: `${frontendUrl}/shop/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl: `${frontendUrl}/services`,
      metadata: {
        type: 'enrollment',
        programId,
        tierId,
        cohortId,
      },
    });

    // Create pending order
    await db.insert(orders).values({
      userId,
      stripeSessionId: session.id,
      status: 'pending',
      total: tiers.price,
      currency: 'gbp',
      customerEmail: user.email,
    });

    res.json({
      success: true,
      data: {
        sessionId: session.id,
        url: session.url,
      },
    });
  } catch (error) {
    next(error);
  }
});

// Create checkout session for product purchase
router.post('/product-session', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { productId } = req.body;
    const userId = req.user!.userId;

    // Get user
    const user = await db.query.users.findById(userId);
    if (!user) {
      throw new AppError('User not found', 404);
    }

    // Get product
    const product = await db.query.products.findFirst({
      where: (products: any, { eq }: any) => eq(products.id, productId),
    });

    if (!product) {
      throw new AppError('Product not found', 404);
    }

    if (!product.isActive) {
      throw new AppError('Product is not available', 400);
    }

    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';

    // Create Stripe checkout session
    const session = await createCheckoutSession({
      userId,
      email: user.email,
      items: [{
        name: product.name,
        description: product.description || undefined,
        price: product.price,
        quantity: 1,
        images: product.image ? [product.image] : undefined,
      }],
      successUrl: `${frontendUrl}/shop/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl: `${frontendUrl}/shop`,
      metadata: {
        type: 'product',
        productId,
      },
    });

    // Create pending order
    await db.insert(orders).values({
      userId,
      stripeSessionId: session.id,
      status: 'pending',
      total: product.price,
      currency: 'gbp',
      customerEmail: user.email,
    });

    res.json({
      success: true,
      data: {
        sessionId: session.id,
        url: session.url,
      },
    });
  } catch (error) {
    next(error);
  }
});

// Get order status
router.get('/order/:orderId', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { orderId } = req.params;

    const order = await db.query.orders.findFirst({
      where: (orders: any, { eq, and }: any) => 
        and(eq(orders.id, orderId), eq(orders.userId, req.user!.userId)),
      with: {
        items: true,
      },
    });

    if (!order) {
      throw new AppError('Order not found', 404);
    }

    res.json({
      success: true,
      data: order,
    });
  } catch (error) {
    next(error);
  }
});

// Get user's orders
router.get('/orders', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userOrders = await db.query.orders.findMany({
      where: (orders: any, { eq }: any) => eq(orders.userId, req.user!.userId),
      orderBy: (orders: any, { desc }: any) => [desc(orders.createdAt)],
      with: {
        items: true,
      },
    });

    res.json({
      success: true,
      data: userOrders,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
