import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const search = searchParams.get('search') || '';
        const jobType = searchParams.get('jobType') || '';
        const location = searchParams.get('location') || '';
        const skills = searchParams.get('skills') || '';
        const minSalary = searchParams.get('minSalary') || '';
        const maxSalary = searchParams.get('maxSalary') || '';
        const timezone = searchParams.get('timezone') || '';
        const visa = searchParams.get('visa') || '';
        const experienceLevel = searchParams.get('experienceLevel') || '';
        const category = searchParams.get('category') || '';
        const companyId = searchParams.get('companyId') || '';
        const sort = searchParams.get('sort') || 'newest';
        const page = parseInt(searchParams.get('page') || '1');
        const limit = 12;

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const where: any = {
            isPublished: true,
        };

        if (search) {
            where.OR = [
                { title: { contains: search, mode: 'insensitive' } },
                { description: { contains: search, mode: 'insensitive' } },
                { company: { contains: search, mode: 'insensitive' } },
            ];
        }

        if (jobType) where.jobType = jobType;
        if (location) where.location = { contains: location, mode: 'insensitive' };
        if (companyId) where.companyId = companyId;
        if (category) where.category = category;
        if (experienceLevel) where.experienceLevel = experienceLevel;
        if (visa === 'true') where.visaSponsorship = true;
        if (timezone) where.timezone = { contains: timezone, mode: 'insensitive' };

        if (minSalary) where.salaryMin = { gte: parseInt(minSalary) };
        if (maxSalary) where.salaryMax = { lte: parseInt(maxSalary) };

        if (skills) {
            const skillList = skills.split(',').map((s) => s.trim()).filter(Boolean);
            if (skillList.length > 0) where.skills = { hasSome: skillList };
        }

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        let orderBy: any = { createdAt: 'desc' };
        if (sort === 'salary_high') orderBy = { salaryMax: 'desc' };
        if (sort === 'salary_low') orderBy = { salaryMin: 'asc' };

        const [jobs, total, categories, experienceLevels] = await Promise.all([
            prisma.job.findMany({
                where,
                orderBy,
                skip: (page - 1) * limit,
                take: limit,
                include: { companyRef: { select: { id: true, name: true, industry: true } } },
            }),
            prisma.job.count({ where }),
            prisma.job.findMany({ select: { category: true }, distinct: ['category'], where: { category: { not: null }, isPublished: true } }),
            prisma.job.findMany({ select: { experienceLevel: true }, distinct: ['experienceLevel'], where: { isPublished: true } }),
        ]);

        return NextResponse.json({
            jobs,
            total,
            page,
            totalPages: Math.ceil(total / limit),
            filters: {
                categories: categories.map(c => c.category).filter(Boolean),
                experienceLevels: experienceLevels.map(e => e.experienceLevel),
            },
        });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('token')?.value;
        if (!token) {
            return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
        }

        const payload = verifyToken(token);
        if (!payload) {
            return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
        }

        const body = await request.json();
        const { title, description, company, location, jobType,
            skills, salary, salaryMin, salaryMax, currency, timezone,
            visaSponsorship, experienceLevel, category, applyUrl } = body;

        if (!title || !description || !company || !location || !jobType) {
            return NextResponse.json(
                { error: 'Missing required fields: title, description, company, location, jobType' },
                { status: 400 }
            );
        }

        const sanitizedDescription = description.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '');

        const job = await prisma.job.create({
            data: {
                title: title.trim(),
                description: sanitizedDescription,
                company: company.trim(),
                location: location.trim(),
                jobType,
                authorId: payload.userId,
                skills: skills || [],
                salary: salary || null,
                salaryMin: salaryMin ? parseInt(salaryMin) : null,
                salaryMax: salaryMax ? parseInt(salaryMax) : null,
                currency: currency || 'USD',
                timezone: timezone || null,
                visaSponsorship: visaSponsorship || false,
                experienceLevel: experienceLevel || 'MID',
                category: category || null,
                applyUrl: applyUrl || null,
                isApproved: true,
                isPublished: true,
            },
        });

        return NextResponse.json({ message: 'Job posted successfully!', job }, { status: 201 });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

