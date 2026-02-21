import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function getUser() {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    if (!token) return null;
    return verifyToken(token);
}

export async function POST(request: Request) {
    try {
        const user = await getUser();
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const { jobTitle, jobDescription, companyName, userName, userSkills, userExperience, userEducation } = await request.json();

        if (!jobTitle) return NextResponse.json({ error: 'Job title is required' }, { status: 400 });

        const prompt = `Generate a professional, ATS-optimized resume tailored to the following job posting. Use clean formatting with clear sections.

**Job Title:** ${jobTitle}
**Company:** ${companyName || 'Not specified'}
**Job Description:** ${jobDescription || 'Not provided'}

**Candidate Information:**
- Name: ${userName || 'Candidate'}
- Skills: ${userSkills?.join(', ') || 'Not specified'}
- Experience: ${JSON.stringify(userExperience) || 'Not specified'}
- Education: ${JSON.stringify(userEducation) || 'Not specified'}

Create a resume with these sections:
1. **Header** - Name and contact placeholders
2. **Professional Summary** - 2-3 sentences tailored to the role
3. **Skills** - Relevant skills organized by category
4. **Professional Experience** - Tailored achievements with metrics
5. **Education** - Formatted education section
6. **Additional** - Certifications, languages, or other relevant info

Format the output in clean markdown. Focus on the skills and experience most relevant to this specific job.`;

        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [
                { role: 'system', content: 'You are an expert resume writer and career coach. Create ATS-optimized, professional resumes that highlight relevant skills and achievements.' },
                { role: 'user', content: prompt },
            ],
            max_tokens: 2000,
            temperature: 0.7,
        });

        const resume = completion.choices[0]?.message?.content || '';

        return NextResponse.json({ resume });
    } catch (error) {
        console.error('Resume generation error:', error);
        return NextResponse.json({ error: 'Failed to generate resume' }, { status: 500 });
    }
}
