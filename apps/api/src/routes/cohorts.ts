import { Router, Request, Response, NextFunction } from 'express';
import { db } from '@premium-coaching/db';
import { cohorts, programs, programTiers } from '@premium-coaching/db/schema';
import { AppError } from '../middleware/errorHandler';

const router = Router();

// Get all cohorts
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { programId, status } = req.query;

    const query: any = {
      where: (cohorts: any, { eq, and }: any) => {
        const conditions = [eq(cohorts.isActive, true)];
        if (programId) {
          conditions.push(eq(cohorts.programId, programId as string));
        }
        return and(...conditions);
      },
      orderBy: (cohorts: any, { asc }: any) => [asc(cohorts.startDate)],
      with: {
        program: true,
        tier: true,
      },
    };

    const allCohorts = await db.query.cohorts.findMany(query);

    res.json({
      success: true,
      data: allCohorts,
    });
  } catch (error) {
    next(error);
  }
});

// Get cohort by ID
router.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    const cohort = await db.query.cohorts.findFirst({
      where: (cohorts, { eq }) => eq(cohorts.id, id),
      with: {
        program: true,
        tier: true,
      },
    });

    if (!cohort) {
      throw new AppError('Cohort not found', 404);
    }

    res.json({
      success: true,
      data: cohort,
    });
  } catch (error) {
    next(error);
  }
});

// Get upcoming cohorts for a program
router.get('/program/:programId/upcoming', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { programId } = req.params;

    const upcomingCohorts = await db.query.cohorts.findMany({
      where: (cohorts: any, { eq, gte, and }: any) => 
        and(
          eq(cohorts.programId, programId),
          eq(cohorts.isActive, true),
          gte(cohorts.startDate, new Date())
        ),
      orderBy: (cohorts: any, { asc }: any) => [asc(cohorts.startDate)],
      with: {
        tier: true,
      },
    });

    res.json({
      success: true,
      data: upcomingCohorts,
    });
  } catch (error) {
    next(error);
  }
});

// Admin: Create cohort
router.post('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { programId, tierId, name, startDate, endDate, capacity } = req.body;

    const [cohort] = await db.insert(cohorts).values({
      programId,
      tierId,
      name,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      capacity,
      enrolledCount: 0,
      isActive: true,
    }).returning();

    res.status(201).json({
      success: true,
      data: cohort,
    });
  } catch (error) {
    next(error);
  }
});

// Admin: Update cohort
router.put('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const [cohort] = await db.update(cohorts)
      .set({ ...updates, updatedAt: new Date() })
      .where(({ id: cohortId }) => cohortId === id)
      .returning();

    if (!cohort) {
      throw new AppError('Cohort not found', 404);
    }

    res.json({
      success: true,
      data: cohort,
    });
  } catch (error) {
    next(error);
  }
});

// Admin: Delete cohort
router.delete('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    await db.update(cohorts)
      .set({ isActive: false })
      .where(({ id: cohortId }) => cohortId === id);

    res.json({
      success: true,
      message: 'Cohort deleted successfully',
    });
  } catch (error) {
    next(error);
  }
});

export default router;
