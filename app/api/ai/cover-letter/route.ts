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

        const { jobTitle, jobDescription, companyName, userName, userSkills, tone } = await request.json();

        if (!jobTitle || !companyName) {
            return NextResponse.json({ error: 'Job title and company name are required' }, { status: 400 });
        }

        const prompt = `Write a compelling, personalized cover letter for the following job application.

**Job Title:** ${jobTitle}
**Company:** ${companyName}
**Job Description:** ${jobDescription || 'Not provided'}

**Applicant:**
- Name: ${userName || 'Applicant'}
- Key Skills: ${userSkills?.join(', ') || 'Not specified'}

**Tone:** ${tone || 'Professional and enthusiastic'}

Guidelines:
- Keep it to 3-4 paragraphs
- Open with a compelling hook showing knowledge of the company
- Highlight 2-3 most relevant skills/experiences with specific examples
- Show genuine enthusiasm for the company's mission
- Close with a clear call-to-action
- Sound authentic, not generic
- Do NOT include placeholder addresses or dates at the top`;

        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [
                { role: 'system', content: 'You are an expert career coach who writes compelling, personalized cover letters. Your letters are concise, authentic, and highlight the candidate\'s unique value proposition.' },
                { role: 'user', content: prompt },
            ],
            max_tokens: 1500,
            temperature: 0.75,
        });

        const coverLetter = completion.choices[0]?.message?.content || '';

        return NextResponse.json({ coverLetter });
    } catch (error) {
        console.error('Cover letter generation error:', error);
        return NextResponse.json({ error: 'Failed to generate cover letter' }, { status: 500 });
    }
}
