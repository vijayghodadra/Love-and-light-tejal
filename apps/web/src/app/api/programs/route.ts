import { NextResponse } from 'next/server';
import { getPrograms, getProgramBySlug } from '@/lib/dataStore';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get('slug');

    if (slug) {
      const program = getProgramBySlug(slug);
      if (!program) {
        return NextResponse.json(
          { error: 'Program not found' },
          { status: 404 }
        );
      }
      return NextResponse.json({
        success: true,
        data: program,
      });
    }

    const programs = getPrograms();
    return NextResponse.json({
      success: true,
      data: programs,
    });
  } catch (error) {
    console.error('Programs API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
