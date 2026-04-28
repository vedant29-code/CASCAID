import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const zone = await prisma.zone.findUnique({
      where: { id },
      include: {
        needs: {
          where: { status: 'active' },
          orderBy: { severityScore: 'desc' }
        },
        cascades: {
          where: { status: 'active' }
        }
      }
    });

    if (!zone) {
      return NextResponse.json({ error: 'Zone not found' }, { status: 404 });
    }

    return NextResponse.json(zone);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to fetch zone details' }, { status: 500 });
  }
}
