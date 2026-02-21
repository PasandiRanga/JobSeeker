import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const search = searchParams.get('search') || '';
        const industry = searchParams.get('industry') || '';
        const size = searchParams.get('size') || '';
        const page = parseInt(searchParams.get('page') || '1');
        const limit = 12;

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const where: any = {};

        if (search) {
            where.OR = [
                { name: { contains: search, mode: 'insensitive' } },
                { description: { contains: search, mode: 'insensitive' } },
                { industry: { contains: search, mode: 'insensitive' } },
            ];
        }

        if (industry) {
            where.industry = industry;
        }

        if (size) {
            where.size = size;
        }

        const [companies, total] = await Promise.all([
            prisma.company.findMany({
                where,
                orderBy: { name: 'asc' },
                skip: (page - 1) * limit,
                take: limit,
                include: {
                    _count: { select: { jobs: true } },
                },
            }),
            prisma.company.count({ where }),
        ]);

        return NextResponse.json({
            companies,
            total,
            page,
            totalPages: Math.ceil(total / limit),
        });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
