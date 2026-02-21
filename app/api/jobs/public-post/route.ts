import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { randomUUID } from 'crypto';
import { sendJobPostConfirmation } from '@/lib/email';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { title, description, company, location, jobType, contactEmail,
            skills, salary, salaryMin, salaryMax, currency, timezone,
            visaSponsorship, experienceLevel, category, applyUrl } = body;

        // Validate required fields
        if (!title || !description || !company || !location || !jobType || !contactEmail) {
            return NextResponse.json(
                { error: 'Missing required fields: title, description, company, location, jobType, contactEmail' },
                { status: 400 }
            );
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(contactEmail)) {
            return NextResponse.json({ error: 'Invalid email format' }, { status: 400 });
        }

        // Sanitize description — strip script tags
        const sanitizedDescription = description.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '');

        // Generate unique edit token
        const editToken = randomUUID();

        const job = await prisma.job.create({
            data: {
                title: title.trim(),
                description: sanitizedDescription,
                company: company.trim(),
                location: location.trim(),
                jobType,
                contactEmail,
                editToken,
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
                authorId: null,
                isApproved: false,
                isPublished: false,
            },
        });

        // Send confirmation email (non-blocking)
        sendJobPostConfirmation(contactEmail, title, editToken);

        return NextResponse.json({
            message: 'Job submitted successfully! It will be reviewed before publishing.',
            jobId: job.id,
            editLink: `/edit-job?token=${editToken}`,
        }, { status: 201 });

    } catch (err) {
        console.error('[public-post] Error:', err);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
