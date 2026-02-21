'use client';

import { useState, Suspense } from 'react';
import { useAuth } from '@/lib/AuthContext';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

function CoverLetterContent() {
    const { user } = useAuth();
    const searchParams = useSearchParams();
    const [jobTitle, setJobTitle] = useState(searchParams.get('jobTitle') || '');
    const [companyName, setCompanyName] = useState(searchParams.get('company') || '');
    const [jobDescription, setJobDescription] = useState('');
    const [skills, setSkills] = useState('');
    const [tone, setTone] = useState('Professional and enthusiastic');
    const [coverLetter, setCoverLetter] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const generate = async () => {
        if (!jobTitle || !companyName) { setError('Job title and company are required'); return; }
        setLoading(true);
        setError('');
        setCoverLetter('');

        try {
            const res = await fetch('/api/ai/cover-letter', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    jobTitle,
                    jobDescription,
                    companyName,
                    userName: user?.name,
                    userSkills: skills.split(',').map(s => s.trim()).filter(Boolean),
                    tone,
                }),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Failed to generate');
            setCoverLetter(data.coverLetter);
        } catch (e: unknown) {
            setError(e instanceof Error ? e.message : 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(coverLetter);
    };

    if (!user) return (
        <div style={{ textAlign: 'center' }}>
            <h1 className="page-title">Cover Letter Generator</h1>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>Login to generate cover letters</p>
            <Link href="/login" className="btn btn-primary">Login</Link>
        </div>
    );

    return (
        <>
            <Link href="/tools" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: 'var(--color-text-secondary)', fontSize: '0.9rem', textDecoration: 'none' }}>← Back to Tools</Link>

            <h1 className="page-title">Cover Letter Generator</h1>
            <p className="page-subtitle">Generate a personalized cover letter tailored to the role and company</p>

            <div className="builder-layout">
                <div className="builder-form card">
                    <div className="form-group">
                        <label className="form-label">Job Title *</label>
                        <input className="form-input" value={jobTitle} onChange={e => setJobTitle(e.target.value)} placeholder="e.g. Product Designer" />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Company *</label>
                        <input className="form-input" value={companyName} onChange={e => setCompanyName(e.target.value)} placeholder="e.g. Figma" />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Job Description</label>
                        <textarea className="form-textarea" rows={4} value={jobDescription} onChange={e => setJobDescription(e.target.value)} placeholder="Paste the job description..." />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Your Key Skills</label>
                        <input className="form-input" value={skills} onChange={e => setSkills(e.target.value)} placeholder="UI/UX, Figma, Design Systems" />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Tone</label>
                        <select className="form-select" value={tone} onChange={e => setTone(e.target.value)}>
                            <option>Professional and enthusiastic</option>
                            <option>Confident and direct</option>
                            <option>Warm and personable</option>
                            <option>Formal and polished</option>
                        </select>
                    </div>
                    {error && <div className="error-msg">{error}</div>}
                    <button className="btn btn-primary" onClick={generate} disabled={loading} style={{ width: '100%' }}>
                        {loading ? 'Generating...' : 'Generate Cover Letter'}
                    </button>
                </div>

                <div className="builder-output">
                    {loading ? (
                        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                            <div className="loading-spinner" />
                            <p style={{ color: 'var(--color-text-muted)', marginTop: '1rem' }}>AI is writing your cover letter...</p>
                        </div>
                    ) : coverLetter ? (
                        <div className="card resume-output">
                            <div className="output-header">
                                <h3>Generated Cover Letter</h3>
                                <button className="btn btn-secondary btn-sm" onClick={copyToClipboard}>Copy</button>
                            </div>
                            <div className="resume-content">{coverLetter}</div>
                        </div>
                    ) : (
                        <div className="card" style={{ textAlign: 'center', padding: '3rem', opacity: 0.6 }}>
                            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}></div>
                            <p>Your generated cover letter will appear here</p>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

export default function CoverLetterPage() {
    return (
        <div className="page-wrapper">
            <div className="container fade-in">
                <Suspense fallback={<div className="loading-spinner" />}>
                    <CoverLetterContent />
                </Suspense>
            </div>

            <style jsx global>{`
        .builder-layout { display: grid; grid-template-columns: 380px 1fr; gap: 1.5rem; align-items: start; }
        .builder-form { position: sticky; top: 85px; }
        .output-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; padding-bottom: 0.75rem; border-bottom: 1px solid var(--color-border); }
        .output-header h3 { font-size: 1rem; font-weight: 700; }
        .resume-content { white-space: pre-wrap; font-size: 0.88rem; line-height: 1.7; color: var(--color-text-secondary); font-family: var(--font-sans); }
        @media (max-width: 900px) { .builder-layout { grid-template-columns: 1fr; } .builder-form { position: static; } }
      `}</style>
        </div>
    );
}
