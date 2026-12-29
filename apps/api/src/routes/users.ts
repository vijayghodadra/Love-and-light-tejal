import { Router, Request, Response, NextFunction } from 'express';
import { db } from '@premium-coaching/db';
import { users, enrollments, notifications } from '@premium-coaching/db/schema';
import { eq } from 'drizzle-orm';
import { AppError } from '../middleware/errorHandler';
import { authenticate, AuthRequest } from '../middleware/auth';

const router = Router();

// Get user profile
router.get('/profile', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.userId;

    const user = await db.select().from(users).where(eq(users.id, userId)).limit(1);

    if (!user[0]) {
      throw new AppError('User not found', 404);
    }

    res.json({
      success: true,
      data: {
        id: user[0].id,
        email: user[0].email,
        firstName: user[0].firstName,
        lastName: user[0].lastName,
        role: user[0].role,
        isEmailVerified: user[0].isEmailVerified,
        avatar: user[0].avatar,
        bio: user[0].bio,
        createdAt: user[0].createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
});

// Update user profile
router.put('/profile', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.userId;
    const { firstName, lastName, bio, avatar } = req.body;

    const [updatedUser] = await db.update(users)
      .set({
        firstName,
        lastName,
        bio,
        avatar,
        updatedAt: new Date(),
      })
      .where(({ id }: any) => id === userId)
      .returning();

    res.json({
      success: true,
      data: {
        id: updatedUser.id,
        email: updatedUser.email,
        firstName: updatedUser.firstName,
        lastName: updatedUser.lastName,
        avatar: updatedUser.avatar,
        bio: updatedUser.bio,
      },
    });
  } catch (error) {
    next(error);
  }
});

// Get user's enrollments
router.get('/enrollments', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.userId;

    const userEnrollments = await db.query.enrollments.findMany({
      where: (enrollments: any, { eq }: any) => eq(enrollments.userId, userId),
      orderBy: (enrollments: any, { desc }: any) => [desc(enrollments.enrolledAt)],
      with: {
        program: true,
        cohort: true,
        tier: true,
      },
    });

    res.json({
      success: true,
      data: userEnrollments,
    });
  } catch (error) {
    next(error);
  }
});

// Get user's notifications
router.get('/notifications', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.userId;
    const { unreadOnly } = req.query;

    const notificationsList = await db.query.notifications.findMany({
      where: unreadOnly 
        ? (notifications: any, { eq, and }: any) =>
            and(
              eq(notifications.userId, userId),
              eq(notifications.isRead, false)
            )
        : (notifications: any, { eq }: any) => eq(notifications.userId, userId),
      orderBy: (notifications: any, { desc }: any) => [desc(notifications.createdAt)],
    });

    res.json({
      success: true,
      data: notificationsList,
    });
  } catch (error) {
    next(error);
  }
});

// Mark notification as read
router.put('/notifications/:id/read', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const userId = req.user!.userId;

    await db.update(notifications)
      .set({ isRead: true })
      .where(({ id: notifId, userId: notifUserId }: any) => notifId === id && notifUserId === userId);

    res.json({
      success: true,
      message: 'Notification marked as read',
    });
  } catch (error) {
    next(error);
  }
});

// Mark all notifications as read
router.put('/notifications/read-all', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.userId;

    await db.update(notifications)
      .set({ isRead: true })
      .where(({ userId: notifUserId }: any) => notifUserId === userId);

    res.json({
      success: true,
      message: 'All notifications marked as read',
    });
  } catch (error) {
    next(error);
  }
});

// Admin: Get all users
router.get('/admin/all', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (req.user!.role !== 'admin') {
      throw new AppError('Not authorized', 403);
    }

    const { page = 1, limit = 20, search, role } = req.query;
    const offset = (Number(page) - 1) * Number(limit);

    let query: any = {
      orderBy: (users: any, { desc }: any) => [desc(users.createdAt)],
    };

    const allUsers = await db.query.users.findMany(query);

    res.json({
      success: true,
      data: allUsers,
    });
  } catch (error) {
    next(error);
  }
});

// Admin: Update user role
router.put('/admin/:id/role', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (req.user!.role !== 'admin') {
      throw new AppError('Not authorized', 403);
    }

    const { id } = req.params;
    const { role } = req.body;

    const [updatedUser] = await db.update(users)
      .set({ role, updatedAt: new Date() })
      .where(({ id: userId }: any) => userId === id)
      .returning();

    res.json({
      success: true,
      data: updatedUser,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
