import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import { prisma } from '@/lib/db';

async function getUser() {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    if (!token) return null;
    return verifyToken(token);
}

export async function GET() {
    try {
        const user = await getUser();
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const savedJobs = await prisma.savedJob.findMany({
            where: { userId: user.userId },
            include: {
                job: {
                    select: {
                        id: true, title: true, company: true, location: true, jobType: true,
                        salary: true, experienceLevel: true, companyId: true,
                        companyRef: { select: { id: true } },
                    },
                },
            },
            orderBy: { updatedAt: 'desc' },
        });

        return NextResponse.json({ savedJobs });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const user = await getUser();
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const { jobId } = await request.json();
        if (!jobId) return NextResponse.json({ error: 'Job ID required' }, { status: 400 });

        const savedJob = await prisma.savedJob.create({
            data: { userId: user.userId, jobId },
        });

        return NextResponse.json({ savedJob }, { status: 201 });
    } catch {
        return NextResponse.json({ error: 'Already saved or invalid job' }, { status: 400 });
    }
}

export async function PATCH(request: Request) {
    try {
        const user = await getUser();
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const { savedJobId, status, notes, appliedAt, interviewDate } = await request.json();
        if (!savedJobId) return NextResponse.json({ error: 'Saved job ID required' }, { status: 400 });

        const savedJob = await prisma.savedJob.update({
            where: { id: savedJobId, userId: user.userId },
            data: {
                ...(status && { status }),
                ...(notes !== undefined && { notes }),
                ...(appliedAt && { appliedAt: new Date(appliedAt) }),
                ...(interviewDate && { interviewDate: new Date(interviewDate) }),
            },
        });

        return NextResponse.json({ savedJob });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function DELETE(request: Request) {
    try {
        const user = await getUser();
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');
        if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });

        await prisma.savedJob.delete({ where: { id, userId: user.userId } });
        return NextResponse.json({ message: 'Removed' });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
