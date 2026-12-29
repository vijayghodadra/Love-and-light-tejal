import { NextResponse } from 'next/server';
import { getProducts, getFeaturedProducts, getProductBySlug } from '@/lib/dataStore';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');
    const slug = searchParams.get('slug');
    const featured = searchParams.get('featured');

    if (slug) {
      const product = getProductBySlug(slug);
      if (!product) {
        return NextResponse.json(
          { error: 'Product not found' },
          { status: 404 }
        );
      }
      return NextResponse.json({
        success: true,
        data: product,
      });
    }

    if (featured === 'true') {
      const products = getFeaturedProducts();
      return NextResponse.json({
        success: true,
        data: products,
      });
    }

    const products = getProducts(type || undefined);
    return NextResponse.json({
      success: true,
      data: products,
    });
  } catch (error) {
    console.error('Products API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
