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

        const alerts = await prisma.jobAlert.findMany({
            where: { userId: user.userId },
            orderBy: { createdAt: 'desc' },
        });

        return NextResponse.json({ alerts });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const user = await getUser();
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const body = await request.json();
        const { keywords, category, jobType, minSalary, timezone, frequency } = body;

        const alert = await prisma.jobAlert.create({
            data: {
                userId: user.userId,
                keywords, category, jobType,
                minSalary: minSalary ? parseInt(minSalary) : null,
                timezone,
                frequency: frequency || 'WEEKLY',
            },
        });

        return NextResponse.json({ alert }, { status: 201 });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function PATCH(request: Request) {
    try {
        const user = await getUser();
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const { alertId, active, ...updates } = await request.json();
        if (!alertId) return NextResponse.json({ error: 'Alert ID required' }, { status: 400 });

        const alert = await prisma.jobAlert.update({
            where: { id: alertId, userId: user.userId },
            data: { ...(active !== undefined && { active }), ...updates },
        });

        return NextResponse.json({ alert });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function DELETE(request: Request) {
    try {
        const user = await getUser();
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const { searchParams } = new URL(request.url);
        const alertId = searchParams.get('id');
        if (!alertId) return NextResponse.json({ error: 'Alert ID required' }, { status: 400 });

        await prisma.jobAlert.delete({ where: { id: alertId, userId: user.userId } });
        return NextResponse.json({ message: 'Alert deleted' });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
