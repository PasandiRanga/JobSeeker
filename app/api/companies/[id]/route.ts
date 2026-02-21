import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const company = await prisma.company.findUnique({
            where: { id },
            include: {
                jobs: { orderBy: { createdAt: 'desc' } },
                _count: { select: { jobs: true } },
            },
        });

        if (!company) {
            return NextResponse.json({ error: 'Company not found' }, { status: 404 });
        }

        return NextResponse.json({ company });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
