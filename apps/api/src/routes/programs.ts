import { Router, Request, Response, NextFunction } from 'express';
import { programs, programTiers, generateId } from '../store/dataStore';

const router = Router();

// Get all programs
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const allPrograms = Array.from(programs.values())
      .filter(p => p.isActive)
      .sort((a, b) => a.displayOrder - b.displayOrder)
      .map(p => ({
        ...p,
        tiers: Array.from(programTiers.values())
          .filter(t => t.programId === p.id)
          .sort((a, b) => a.displayOrder - b.displayOrder)
      }));

    res.json({
      success: true,
      data: allPrograms,
    });
  } catch (error) {
    next(error);
  }
});

// Get program by slug
router.get('/:slug', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { slug } = req.params;

    const program = Array.from(programs.values())
      .find(p => p.slug === slug && p.isActive);

    if (!program) {
      return res.status(404).json({ error: 'Program not found' });
    }

    const tiers = Array.from(programTiers.values())
      .filter(t => t.programId === program.id)
      .sort((a, b) => a.displayOrder - b.displayOrder);

    res.json({
      success: true,
      data: { ...program, tiers },
    });
  } catch (error) {
    next(error);
  }
});

// Admin: Create program
router.post('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, slug, description, longDescription, image, displayOrder } = req.body;

    const program = {
      id: generateId(),
      name,
      slug,
      description,
      longDescription,
      image,
      displayOrder: displayOrder || 0,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    programs.set(program.id, program);

    res.status(201).json({
      success: true,
      data: program,
    });
  } catch (error) {
    next(error);
  }
});

// Admin: Update program
router.put('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const existingProgram = programs.get(id);
    if (!existingProgram) {
      return res.status(404).json({ error: 'Program not found' });
    }

    const updatedProgram = {
      ...existingProgram,
      ...updates,
      updatedAt: new Date(),
    };

    programs.set(id, updatedProgram);

    res.json({
      success: true,
      data: updatedProgram,
    });
  } catch (error) {
    next(error);
  }
});

// Admin: Create program tier
router.post('/:id/tiers', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { name, description, duration, sessions, price, stripePriceId, isPopular, features, displayOrder } = req.body;

    const tier = {
      id: generateId(),
      programId: id,
      name,
      description,
      duration,
      sessions,
      price,
      stripePriceId,
      isPopular: isPopular || false,
      features: features || [],
      displayOrder: displayOrder || 0,
    };

    programTiers.set(tier.id, tier);

    res.status(201).json({
      success: true,
      data: tier,
    });
  } catch (error) {
    next(error);
  }
});

// Admin: Update program tier
router.put('/tiers/:tierId', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tierId } = req.params;
    const updates = req.body;

    const existingTier = programTiers.get(tierId);
    if (!existingTier) {
      return res.status(404).json({ error: 'Tier not found' });
    }

    const updatedTier = {
      ...existingTier,
      ...updates,
    };

    programTiers.set(tierId, updatedTier);

    res.json({
      success: true,
      data: updatedTier,
    });
  } catch (error) {
    next(error);
  }
});

// Admin: Delete program tier
router.delete('/tiers/:tierId', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tierId } = req.params;

    programTiers.delete(tierId);

    res.json({
      success: true,
      message: 'Tier deleted successfully',
    });
  } catch (error) {
    next(error);
  }
});

export default router;
