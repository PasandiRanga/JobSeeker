import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';

// PUT — owner-only edit
export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        const cookieStore = await cookies();
        const token = cookieStore.get('token')?.value;
        if (!token) return NextResponse.json({ error: 'Auth required' }, { status: 401 });

        const payload = verifyToken(token);
        if (!payload) return NextResponse.json({ error: 'Invalid token' }, { status: 401 });

        const job = await prisma.job.findUnique({ where: { id } });
        if (!job) return NextResponse.json({ error: 'Job not found' }, { status: 404 });
        if (job.authorId !== payload.userId) {
            return NextResponse.json({ error: 'Not authorized to edit this job' }, { status: 403 });
        }

        const body = await request.json();
        const allowedFields = [
            'title', 'description', 'company', 'location', 'jobType',
            'skills', 'salary', 'salaryMin', 'salaryMax', 'currency',
            'timezone', 'visaSponsorship', 'experienceLevel', 'category', 'applyUrl',
        ];

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const data: any = {};
        for (const key of allowedFields) {
            if (body[key] !== undefined) data[key] = body[key];
        }
        if (data.salaryMin) data.salaryMin = parseInt(data.salaryMin);
        if (data.salaryMax) data.salaryMax = parseInt(data.salaryMax);
        if (data.description) {
            data.description = data.description.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '');
        }

        const updated = await prisma.job.update({ where: { id }, data });
        return NextResponse.json({ message: 'Job updated', job: updated });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

// DELETE — owner-only delete
export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        const cookieStore = await cookies();
        const token = cookieStore.get('token')?.value;
        if (!token) return NextResponse.json({ error: 'Auth required' }, { status: 401 });

        const payload = verifyToken(token);
        if (!payload) return NextResponse.json({ error: 'Invalid token' }, { status: 401 });

        const job = await prisma.job.findUnique({ where: { id } });
        if (!job) return NextResponse.json({ error: 'Job not found' }, { status: 404 });
        if (job.authorId !== payload.userId) {
            return NextResponse.json({ error: 'Not authorized' }, { status: 403 });
        }

        await prisma.savedJob.deleteMany({ where: { jobId: id } });
        await prisma.job.delete({ where: { id } });
        return NextResponse.json({ message: 'Job deleted' });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

// GET — single job
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        const job = await prisma.job.findUnique({
            where: { id },
            include: { companyRef: { select: { id: true, name: true, industry: true } } },
        });

        if (!job) return NextResponse.json({ error: 'Job not found' }, { status: 404 });

        // Don't expose editToken publicly
        const { editToken: _t, ...safeJob } = job;
        void _t;
        return NextResponse.json(safeJob);
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
