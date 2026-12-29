import { Router, Request, Response, NextFunction } from 'express';
import { db } from '@premium-coaching/db';
import { communityPosts, communityComments, postLikes, commentLikes, enrollments, notifications } from '@premium-coaching/db/schema';
import { AppError } from '../middleware/errorHandler';
import { authenticate, AuthRequest } from '../middleware/auth';

const router = Router();

// Get community posts
router.get('/posts', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.userId;
    const { cohortId } = req.query;

    // Get user's enrollments to find their cohorts
    const userEnrollments = await db.query.enrollments.findMany({
      where: (enrollments: any, { eq, and }: any) =>
        and(
          eq(enrollments.userId, userId),
          eq(enrollments.status, 'active')
        ),
    });

    const enrolledCohortIds = userEnrollments.map((e: any) => e.cohortId);

    // Get posts from user's cohorts
    const posts = await db.query.communityPosts.findMany({
      where: (communityPosts: any, { inArray, or, isNull }: any) =>
        inArray(communityPosts.cohortId, enrolledCohortIds),
      orderBy: (communityPosts: any, { desc }: any) => [desc(communityPosts.createdAt)],
      with: {
        user: {
          columns: {
            id: true,
            firstName: true,
            lastName: true,
            avatar: true,
          },
        },
        cohort: true,
      },
    });

    res.json({
      success: true,
      data: posts,
    });
  } catch (error) {
    next(error);
  }
});

// Get single post with comments
router.get('/posts/:id', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    const post = await db.query.communityPosts.findFirst({
      where: (communityPosts: any, { eq }: any) => eq(communityPosts.id, id),
      with: {
        user: {
          columns: {
            id: true,
            firstName: true,
            lastName: true,
            avatar: true,
          },
        },
        cohort: true,
      },
    });

    if (!post) {
      throw new AppError('Post not found', 404);
    }

    // Increment view count
    await db.update(communityPosts)
      .set({ viewCount: post.viewCount + 1 })
      .where(({ id: postId }: any) => postId === id);

    // Get comments
    const comments = await db.query.communityComments.findMany({
      where: (communityComments: any, { eq }: any) => eq(communityComments.postId, id),
      orderBy: (communityComments: any, { asc }: any) => [asc(communityComments.createdAt)],
      with: {
        user: {
          columns: {
            id: true,
            firstName: true,
            lastName: true,
            avatar: true,
          },
        },
      },
    });

    // Check if user liked the post
    const userLike = await db.query.postLikes.findFirst({
      where: (postLikes: any, { eq, and }: any) =>
        and(
          eq(postLikes.postId, id),
          eq(postLikes.userId, req.user!.userId)
        ),
    });

    res.json({
      success: true,
      data: {
        ...post,
        comments,
        isLiked: !!userLike,
      },
    });
  } catch (error) {
    next(error);
  }
});

// Create post
router.post('/posts', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.userId;
    const { title, content, cohortId } = req.body;

    // Verify user is enrolled in this cohort
    if (cohortId) {
      const enrollment = await db.query.enrollments.findFirst({
        where: (enrollments: any, { eq, and }: any) =>
          and(
            eq(enrollments.userId, userId),
            eq(enrollments.cohortId, cohortId),
            eq(enrollments.status, 'active')
          ),
      });

      if (!enrollment) {
        throw new AppError('You must be enrolled in this cohort to post', 403);
      }
    }

    const [post] = await db.insert(communityPosts).values({
      userId,
      cohortId,
      title,
      content,
    }).returning();

    // Get user info for response
    const user = await db.query.users.findById(userId);

    res.status(201).json({
      success: true,
      data: {
        ...post,
        user: {
          id: user?.id,
          firstName: user?.firstName,
          lastName: user?.lastName,
          avatar: user?.avatar,
        },
      },
    });
  } catch (error) {
    next(error);
  }
});

// Create comment
router.post('/comments', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.userId;
    const { postId, content, parentId } = req.body;

    // Verify user is enrolled in the post's cohort
    const post = await db.query.communityPosts.findFirst({
      where: (communityPosts: any, { eq }: any) => eq(communityPosts.id, postId),
    });

    if (!post) {
      throw new AppError('Post not found', 404);
    }

    if (post.cohortId) {
      const enrollment = await db.query.enrollments.findFirst({
        where: (enrollments: any, { eq, and }: any) =>
          and(
            eq(enrollments.userId, userId),
            eq(enrollments.cohortId, post.cohortId),
            eq(enrollments.status, 'active')
          ),
      });

      if (!enrollment) {
        throw new AppError('You must be enrolled in this cohort to comment', 403);
      }
    }

    const [comment] = await db.insert(communityComments).values({
      postId,
      userId,
      content,
      parentId,
    }).returning();

    // Update post comment count
    await db.update(communityPosts)
      .set({ commentCount: post.commentCount + 1 })
      .where(({ id }: any) => id === postId);

    // Create notification for post author
    if (post.userId !== userId) {
      await db.insert(notifications).values({
        userId: post.userId,
        type: 'comment',
        title: 'New Comment',
        message: 'Someone commented on your post',
        link: `/account/community?post=${postId}`,
      });
    }

    // Get user info
    const user = await db.query.users.findById(userId);

    res.status(201).json({
      success: true,
      data: {
        ...comment,
        user: {
          id: user?.id,
          firstName: user?.firstName,
          lastName: user?.lastName,
          avatar: user?.avatar,
        },
      },
    });
  } catch (error) {
    next(error);
  }
});

// Like/unlike post
router.post('/posts/:id/like', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const userId = req.user!.userId;

    const existingLike = await db.query.postLikes.findFirst({
      where: (postLikes: any, { eq, and }: any) =>
        and(
          eq(postLikes.postId, id),
          eq(postLikes.userId, userId)
        ),
    });

    const post = await db.query.communityPosts.findFirst({
      where: (communityPosts: any, { eq }: any) => eq(communityPosts.id, id),
    });

    if (!post) {
      throw new AppError('Post not found', 404);
    }

    if (existingLike) {
      // Unlike
      await db.delete(postLikes).where(({ id }: any) => id === existingLike.id);
      await db.update(communityPosts)
        .set({ likeCount: Math.max(0, post.likeCount - 1) })
        .where(({ id: postId }: any) => postId === id);
    } else {
      // Like
      await db.insert(postLikes).values({
        postId: id,
        userId,
      });
      await db.update(communityPosts)
        .set({ likeCount: post.likeCount + 1 })
        .where(({ id: postId }: any) => postId === id);
    }

    res.json({
      success: true,
      message: existingLike ? 'Unliked' : 'Liked',
    });
  } catch (error) {
    next(error);
  }
});

// Admin: Delete post
router.delete('/admin/posts/:id', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (req.user!.role !== 'admin') {
      throw new AppError('Not authorized', 403);
    }

    const { id } = req.params;

    await db.delete(communityPosts).where(({ id: postId }: any) => postId === id);

    res.json({
      success: true,
      message: 'Post deleted successfully',
    });
  } catch (error) {
    next(error);
  }
});

export default router;
