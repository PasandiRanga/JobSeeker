import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';

export async function GET() {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('token')?.value;
        if (!token) return NextResponse.json({ error: 'Auth required' }, { status: 401 });

        const payload = verifyToken(token);
        if (!payload) return NextResponse.json({ error: 'Invalid token' }, { status: 401 });

        const jobs = await prisma.job.findMany({
            where: { authorId: payload.userId },
            orderBy: { createdAt: 'desc' },
            select: {
                id: true, title: true, company: true, location: true,
                jobType: true, isApproved: true, isPublished: true, createdAt: true,
            },
        });

        return NextResponse.json({ jobs });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
