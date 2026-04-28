import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// Mock data for fallback (Vercel/stateless environments)
const MOCK_ZONES = [
  { id: "z1", name: "River Basin Area", lat: 25.3176, lng: 82.9739, deadZone: false, _count: { needs: 12 }, maxSeverity: 85, hasActiveCascade: true },
  { id: "z2", name: "Industrial Colony", lat: 25.3356, lng: 82.9939, deadZone: false, _count: { needs: 8 }, maxSeverity: 72, hasActiveCascade: false },
  { id: "z3", name: "Old Market District", lat: 25.2976, lng: 82.9539, deadZone: false, _count: { needs: 15 }, maxSeverity: 45, hasActiveCascade: false },
  { id: "z4", name: "Temple Road Corridor", lat: 25.3106, lng: 83.0139, deadZone: false, _count: { needs: 5 }, maxSeverity: 30, hasActiveCascade: false },
  { id: "z5", name: "Slum Rehab Zone", lat: 25.3476, lng: 82.9639, deadZone: false, _count: { needs: 9 }, maxSeverity: 92, hasActiveCascade: true },
  { id: "z6", name: "North Varanpur", lat: 25.3676, lng: 82.9839, deadZone: true, _count: { needs: 0 }, maxSeverity: 0, hasActiveCascade: false },
  { id: "z7", name: "South Transit Hub", lat: 25.2776, lng: 82.9839, deadZone: false, _count: { needs: 4 }, maxSeverity: 20, hasActiveCascade: false },
];

export async function GET() {
  try {
    const zones = await prisma.zone.findMany({
      include: {
        _count: {
          select: { needs: { where: { status: 'active' } } }
        },
        needs: {
          where: { status: 'active' },
          select: { severityScore: true }
        },
        cascades: {
          where: { status: 'active' },
          select: { id: true }
        }
      }
    });

    if (zones.length === 0) return NextResponse.json(MOCK_ZONES);

    const enrichedZones = zones.map(zone => {
      const maxSeverity = zone.needs.length > 0 
        ? Math.max(...zone.needs.map(n => n.severityScore)) 
        : 0;
        
      return {
        id: zone.id,
        name: zone.name,
        lat: zone.lat,
        lng: zone.lng,
        deadZone: zone.deadZone,
        _count: zone._count,
        maxSeverity,
        hasActiveCascade: zone.cascades.length > 0
      };
    });

    return NextResponse.json(enrichedZones);
  } catch (error) {
    console.error('Database connection failed, returning mock data:', error);
    return NextResponse.json(MOCK_ZONES);
  }
}
