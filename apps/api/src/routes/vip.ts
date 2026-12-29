import { Router, Request, Response, NextFunction } from 'express';
import { db } from '@premium-coaching/db';
import { vipApplications, users } from '@premium-coaching/db/schema';
import { AppError } from '../middleware/errorHandler';
import { authenticate, AuthRequest } from '../middleware/auth';
import { sendEmail } from '../services/email';

const router = Router();

// Apply for VIP coaching
router.post('/apply', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { goals, situation, budget } = req.body;
    const userId = req.user!.userId;

    // Check if user already has a pending application
    const existingApplication = await db.query.vipApplications.findFirst({
      where: (vipApplications: any, { eq, and }: any) =>
        and(
          eq(vipApplications.userId, userId),
          eq(vipApplications.status, 'pending')
        ),
    });

    if (existingApplication) {
      throw new AppError('You already have a pending application', 400);
    }

    // Get user
    const user = await db.query.users.findById(userId);
    if (!user) {
      throw new AppError('User not found', 404);
    }

    // Create application
    const [application] = await db.insert(vipApplications).values({
      userId,
      goals,
      situation,
      budget,
      status: 'pending',
    }).returning();

    // Send confirmation email
    await sendEmail({
      to: user.email,
      subject: 'VIP Application Received - Premium Coaching',
      type: 'vip_application_received',
      data: {
        name: user.firstName,
      },
    });

    res.status(201).json({
      success: true,
      data: application,
      message: 'Application submitted successfully',
    });
  } catch (error) {
    next(error);
  }
});

// Get user's VIP application status
router.get('/my-application', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.userId;

    const application = await db.query.vipApplications.findFirst({
      where: (vipApplications: any, { eq }: any) => eq(vipApplications.userId, userId),
      orderBy: (vipApplications: any, { desc }: any) => [desc(vipApplications.createdAt)],
    });

    res.json({
      success: true,
      data: application,
    });
  } catch (error) {
    next(error);
  }
});

// Admin: Get all VIP applications
router.get('/admin/applications', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    // Check if user is admin
    if (req.user!.role !== 'admin') {
      throw new AppError('Not authorized', 403);
    }

    const { status } = req.query;

    const applications = await db.query.vipApplications.findMany({
      where: status ? (vipApplications: any, { eq }: any) => eq(vipApplications.status, status as string) : undefined,
      orderBy: (vipApplications: any, { desc }: any) => [desc(vipApplications.createdAt)],
      with: {
        user: true,
      },
    });

    res.json({
      success: true,
      data: applications,
    });
  } catch (error) {
    next(error);
  }
});

// Admin: Review VIP application
router.put('/admin/applications/:id/review', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    // Check if user is admin
    if (req.user!.role !== 'admin') {
      throw new AppError('Not authorized', 403);
    }

    const { id } = req.params;
    const { status, adminNotes } = req.body;

    const application = await db.query.vipApplications.findFirst({
      where: (vipApplications: any, { eq }: any) => eq(vipApplications.id, id),
      with: {
        user: true,
      },
    });

    if (!application) {
      throw new AppError('Application not found', 404);
    }

    // Update application
    const [updatedApplication] = await db.update(vipApplications)
      .set({
        status,
        adminNotes,
        reviewedAt: new Date(),
      })
      .where(({ id: appId }: any) => appId === id)
      .returning();

    // Send email notification
    if (application.user) {
      if (status === 'approved') {
        // Update user role to VIP
        await db.update(users)
          .set({ role: 'vip' })
          .where(({ id: userId }: any) => userId === application.userId);

        await sendEmail({
          to: application.user.email,
          subject: 'Welcome to VIP Coaching - Premium Coaching',
          type: 'vip_accepted',
          data: {
            name: application.user.firstName,
          },
        });
      }
    }

    res.json({
      success: true,
      data: updatedApplication,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
