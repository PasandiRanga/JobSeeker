import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';

async function getAdmin() {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    if (!token) return null;
    const payload = verifyToken(token);
    if (!payload) return null;
    const user = await prisma.user.findUnique({ where: { id: payload.userId }, select: { role: true } });
    if (!user || user.role !== 'admin') return null;
    return payload;
}

// GET — list unapproved jobs
export async function GET() {
    try {
        const admin = await getAdmin();
        if (!admin) return NextResponse.json({ error: 'Admin access required' }, { status: 403 });

        const jobs = await prisma.job.findMany({
            where: { isApproved: false },
            orderBy: { createdAt: 'desc' },
            select: {
                id: true, title: true, company: true, location: true,
                jobType: true, contactEmail: true, authorId: true,
                createdAt: true, isApproved: true, isPublished: true,
            },
        });

        return NextResponse.json({ jobs });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

// PUT — approve a job
export async function PUT(request: Request) {
    try {
        const admin = await getAdmin();
        if (!admin) return NextResponse.json({ error: 'Admin access required' }, { status: 403 });

        const { jobId, action } = await request.json();
        if (!jobId || !action) {
            return NextResponse.json({ error: 'jobId and action required' }, { status: 400 });
        }

        if (action === 'approve') {
            const job = await prisma.job.update({
                where: { id: jobId },
                data: { isApproved: true, isPublished: true },
            });
            return NextResponse.json({ message: 'Job approved', job });
        }

        if (action === 'reject') {
            await prisma.savedJob.deleteMany({ where: { jobId } });
            await prisma.job.delete({ where: { id: jobId } });
            return NextResponse.json({ message: 'Job rejected and deleted' });
        }

        return NextResponse.json({ error: 'Invalid action. Use "approve" or "reject".' }, { status: 400 });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
