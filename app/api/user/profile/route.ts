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

        const profile = await prisma.user.findUnique({
            where: { id: user.userId },
            select: {
                id: true, name: true, email: true, headline: true, bio: true,
                skills: true, location: true, timezone: true, avatar: true,
                profile: true,
            },
        });

        return NextResponse.json({ profile });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function PUT(request: Request) {
    try {
        const user = await getUser();
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const body = await request.json();
        const { name, headline, bio, skills, location, timezone, experience, education, links } = body;

        const updated = await prisma.user.update({
            where: { id: user.userId },
            data: {
                ...(name && { name }),
                ...(headline !== undefined && { headline }),
                ...(bio !== undefined && { bio }),
                ...(skills && { skills }),
                ...(location !== undefined && { location }),
                ...(timezone !== undefined && { timezone }),
            },
            select: { id: true, name: true, email: true, headline: true, bio: true, skills: true, location: true, timezone: true },
        });

        // Upsert profile
        if (experience !== undefined || education !== undefined || links !== undefined) {
            await prisma.userProfile.upsert({
                where: { userId: user.userId },
                create: {
                    userId: user.userId,
                    experience: experience || [],
                    education: education || [],
                    links: links || {},
                },
                update: {
                    ...(experience !== undefined && { experience }),
                    ...(education !== undefined && { education }),
                    ...(links !== undefined && { links }),
                },
            });
        }

        return NextResponse.json({ profile: updated });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
