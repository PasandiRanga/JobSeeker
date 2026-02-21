import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

// GET job by edit token
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const token = searchParams.get('token');

        if (!token) {
            return NextResponse.json({ error: 'Token is required' }, { status: 400 });
        }

        const job = await prisma.job.findUnique({ where: { editToken: token } });
        if (!job) {
            return NextResponse.json({ error: 'Invalid or expired token' }, { status: 404 });
        }

        // Return job data without exposing the editToken
        const { editToken: _tok, ...safeJob } = job;
        void _tok;
        return NextResponse.json(safeJob);
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

// PUT — update job by token
export async function PUT(request: Request) {
    try {
        const body = await request.json();
        const { token, ...updates } = body;

        if (!token) {
            return NextResponse.json({ error: 'Token is required' }, { status: 400 });
        }

        const job = await prisma.job.findUnique({ where: { editToken: token } });
        if (!job) {
            return NextResponse.json({ error: 'Invalid or expired token' }, { status: 403 });
        }

        // Only allow updating safe fields
        const allowedFields = [
            'title', 'description', 'company', 'location', 'jobType',
            'skills', 'salary', 'salaryMin', 'salaryMax', 'currency',
            'timezone', 'visaSponsorship', 'experienceLevel', 'category',
            'applyUrl', 'contactEmail',
        ];

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const data: any = {};
        for (const key of allowedFields) {
            if (updates[key] !== undefined) data[key] = updates[key];
        }

        if (data.salaryMin) data.salaryMin = parseInt(data.salaryMin);
        if (data.salaryMax) data.salaryMax = parseInt(data.salaryMax);
        if (data.description) {
            data.description = data.description.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '');
        }

        const updated = await prisma.job.update({
            where: { id: job.id },
            data,
        });

        return NextResponse.json({ message: 'Job updated successfully', job: updated });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

// DELETE — delete job by token
export async function DELETE(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const token = searchParams.get('token');

        if (!token) {
            return NextResponse.json({ error: 'Token is required' }, { status: 400 });
        }

        const job = await prisma.job.findUnique({ where: { editToken: token } });
        if (!job) {
            return NextResponse.json({ error: 'Invalid or expired token' }, { status: 403 });
        }

        await prisma.savedJob.deleteMany({ where: { jobId: job.id } });
        await prisma.job.delete({ where: { id: job.id } });

        return NextResponse.json({ message: 'Job deleted successfully' });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
