import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET: Retrieve all talent profiles from the database
export async function GET() {
    try {
        const talent = await prisma.talentProfile.findMany({
            orderBy: { matchScore: 'desc' }
        });
        return NextResponse.json(talent, { status: 200 });
    } catch (error) {
        console.error("Error fetching talent profiles from DB:", error);
        return NextResponse.json({ error: 'Failed to fetch talent profiles' }, { status: 500 });
    }
}
