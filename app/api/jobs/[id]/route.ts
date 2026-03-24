import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET: Retrieve a specific job by ID from DB
export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const job = await prisma.job.findUnique({
            where: { id: id }
        });
        
        if (!job) {
            return NextResponse.json({ error: 'Job not found' }, { status: 404 });
        }
        
        return NextResponse.json(job, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch job' }, { status: 500 });
    }
}

// PUT: Update an existing job posting in DB
export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id: jobId } = await params;
        const body = await request.json();
        
        // Remove id and standard audit fields so they aren't overwritten
        const { id, createdAt, updatedAt, ...updateData } = body;

        const updatedJob = await prisma.job.update({
            where: { id: jobId },
            data: updateData
        });
        
        return NextResponse.json(updatedJob, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update job' }, { status: 500 });
    }
}

// DELETE: Remove a job posting from DB
export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        await prisma.job.delete({
            where: { id: id }
        });
        
        return NextResponse.json({ success: true, message: 'Job deleted successfully' }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to delete job' }, { status: 500 });
    }
}
