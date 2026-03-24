import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';

// GET: Retrieve all job postings from the database
export async function GET() {
    try {
        const session = await auth();
        const userId = session?.user?.id;

        const query: any = {
            orderBy: { createdAt: 'desc' }
        };

        if (userId) {
            query.include = {
                savedBy: { where: { userId } },
                applications: { where: { userId } },
            };
        }

        const jobs = await (prisma.job.findMany as any)(query);

        const formattedJobs = jobs.map((job: any) => ({
            ...job,
            isSaved: !!job.savedBy?.length,
            hasApplied: !!job.applications?.length,
            savedBy: undefined,
            applications: undefined
        }));

        return NextResponse.json(formattedJobs, { status: 200 });
    } catch (error) {
        console.error("Error fetching jobs from DB:", error);
        return NextResponse.json({ error: 'Failed to fetch jobs' }, { status: 500 });
    }
}

// POST: Create a new job posting in the database
export async function POST(request: Request) {
    try {
        const body = await request.json();
        
        // Basic validation
        if (!body.title || !body.company) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const newJob = await prisma.job.create({
            data: {
                title: body.title,
                company: body.company,
                location: body.location || 'Remote',
                type: body.type || 'Full-time',
                salary: body.salary || 'Not specified',
                status: body.status || 'Active',
                logo: body.logo || "/images/techflow_logo.png",
                applicants: body.applicants || 0,
                description: body.description || ""
            }
        });

        return NextResponse.json(newJob, { status: 201 });
    } catch (error) {
        console.error("Error creating job in DB:", error);
        return NextResponse.json({ error: 'Failed to create job' }, { status: 500 });
    }
}
