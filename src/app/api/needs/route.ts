import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

const MOCK_NEEDS = [
  { id: "n1", type: "Food", urgency: "Needed Today", severityScore: 85, daysUnresolved: 1, lat: 25.3176, lng: 82.9739, zone: { name: "River Basin Area" } },
  { id: "n2", type: "Medical", urgency: "Needed Today", severityScore: 92, daysUnresolved: 0, lat: 25.3476, lng: 82.9639, zone: { name: "Slum Rehab Zone" } },
  { id: "n3", type: "Water", urgency: "This Week", severityScore: 65, daysUnresolved: 3, lat: 25.3356, lng: 82.9939, zone: { name: "Industrial Colony" } },
  { id: "n4", type: "Shelter", urgency: "Ongoing Issue", severityScore: 40, daysUnresolved: 12, lat: 25.2976, lng: 82.9539, zone: { name: "Old Market District" } },
];

export async function GET() {
  try {
    const needs = await prisma.need.findMany({
      where: { status: 'active' },
      orderBy: { severityScore: 'desc' },
      include: {
        zone: {
          select: { name: true }
        }
      }
    });

    if (needs.length === 0) return NextResponse.json(MOCK_NEEDS);

    return NextResponse.json(needs);
  } catch (error) {
    console.error('Database connection failed, returning mock data:', error);
    return NextResponse.json(MOCK_NEEDS);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // In a real app we'd need to find the closest zone or create one.
    // For this prototype, just pick a random zone if not provided.
    let zoneId = body.zoneId;
    if (!zoneId) {
      const zone = await prisma.zone.findFirst();
      zoneId = zone?.id;
    }

    const need = await prisma.need.create({
      data: {
        type: body.type,
        zoneId: zoneId,
        urgency: body.urgency,
        severityScore: 50, // Default for new needs
        daysUnresolved: 0,
        description: body.description || '',
        lat: body.lat,
        lng: body.lng,
      }
    });

    return NextResponse.json(need, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to create need' }, { status: 500 });
  }
}
