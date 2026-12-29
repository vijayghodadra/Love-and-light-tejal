import { Router, Request, Response, NextFunction } from 'express';
import { products, generateId } from '../store/dataStore';

const router = Router();

// Get all products (public)
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { type } = req.query;

    let allProducts = Array.from(products.values())
      .filter(p => p.isActive);

    if (type) {
      allProducts = allProducts.filter(p => p.type === type);
    }

    // Sort by createdAt descending
    allProducts.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

    res.json({
      success: true,
      data: allProducts,
    });
  } catch (error) {
    next(error);
  }
});

// Get featured products
router.get('/featured', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const featuredProducts = Array.from(products.values())
      .filter(p => p.isActive && p.isFeatured)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

    res.json({
      success: true,
      data: featuredProducts,
    });
  } catch (error) {
    next(error);
  }
});

// Get product by slug
router.get('/:slug', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { slug } = req.params;

    const product = Array.from(products.values())
      .find(p => p.slug === slug && p.isActive);

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({
      success: true,
      data: product,
    });
  } catch (error) {
    next(error);
  }
});

// Admin: Create product
router.post('/admin', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const {
      name,
      slug,
      type,
      description,
      longDescription,
      image,
      price,
      isFeatured,
      content,
      cohortStartDate,
      cohortCapacity,
    } = req.body;

    const product = {
      id: generateId(),
      name,
      slug,
      type,
      description,
      longDescription,
      image,
      price,
      isFeatured: isFeatured || false,
      isActive: true,
      content,
      cohortStartDate: cohortStartDate ? new Date(cohortStartDate) : undefined,
      cohortCapacity,
      spotsRemaining: cohortCapacity,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    products.set(product.id, product);

    res.status(201).json({
      success: true,
      data: product,
    });
  } catch (error) {
    next(error);
  }
});

// Admin: Update product
router.put('/admin/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const existingProduct = products.get(id);
    if (!existingProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const updatedProduct = {
      ...existingProduct,
      ...updates,
      updatedAt: new Date(),
    };

    products.set(id, updatedProduct);

    res.json({
      success: true,
      data: updatedProduct,
    });
  } catch (error) {
    next(error);
  }
});

// Admin: Delete (deactivate) product
router.delete('/admin/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    const existingProduct = products.get(id);
    if (!existingProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const updatedProduct = {
      ...existingProduct,
      isActive: false,
      updatedAt: new Date(),
    };

    products.set(id, updatedProduct);

    res.json({
      success: true,
      message: 'Product deactivated successfully',
    });
  } catch (error) {
    next(error);
  }
});

export default router;
