'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/AuthContext';
import Link from 'next/link';

export default function ResumeBuilderPage() {
    const { user } = useAuth();
    const [jobTitle, setJobTitle] = useState('');
    const [companyName, setCompanyName] = useState('');
    const [jobDescription, setJobDescription] = useState('');
    const [skills, setSkills] = useState('');
    const [resume, setResume] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const generate = async () => {
        if (!jobTitle) { setError('Job title is required'); return; }
        setLoading(true);
        setError('');
        setResume('');

        try {
            const res = await fetch('/api/ai/resume', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    jobTitle,
                    jobDescription,
                    companyName,
                    userName: user?.name,
                    userSkills: skills.split(',').map(s => s.trim()).filter(Boolean),
                }),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Failed to generate');
            setResume(data.resume);
        } catch (e: unknown) {
            setError(e instanceof Error ? e.message : 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(resume);
    };

    if (!user) return (
        <div className="page-wrapper"><div className="container" style={{ textAlign: 'center' }}>
            <h1 className="page-title">AI Resume Builder</h1>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>Login to generate tailored resumes</p>
            <Link href="/login" className="btn btn-primary">Login</Link>
        </div></div>
    );

    return (
        <div className="page-wrapper">
            <div className="container fade-in">
                <Link href="/tools" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: 'var(--color-text-secondary)', fontSize: '0.9rem', textDecoration: 'none' }}>← Back to Tools</Link>

                <h1 className="page-title">AI Resume Builder</h1>
                <p className="page-subtitle">Enter the job details and your skills — we&apos;ll generate an ATS-optimized resume</p>

                <div className="builder-layout">
                    <div className="builder-form card">
                        <div className="form-group">
                            <label className="form-label">Job Title *</label>
                            <input className="form-input" value={jobTitle} onChange={e => setJobTitle(e.target.value)} placeholder="e.g. Senior Frontend Engineer" />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Company</label>
                            <input className="form-input" value={companyName} onChange={e => setCompanyName(e.target.value)} placeholder="e.g. Vercel" />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Job Description</label>
                            <textarea className="form-textarea" rows={4} value={jobDescription} onChange={e => setJobDescription(e.target.value)} placeholder="Paste the job description here..." />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Your Skills (comma-separated)</label>
                            <input className="form-input" value={skills} onChange={e => setSkills(e.target.value)} placeholder="React, TypeScript, Node.js, CSS" />
                        </div>
                        {error && <div className="error-msg">{error}</div>}
                        <button className="btn btn-primary" onClick={generate} disabled={loading} style={{ width: '100%' }}>
                            {loading ? 'Generating...' : 'Generate Resume'}
                        </button>
                    </div>

                    <div className="builder-output">
                        {loading ? (
                            <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                                <div className="loading-spinner" />
                                <p style={{ color: 'var(--color-text-muted)', marginTop: '1rem' }}>AI is crafting your resume...</p>
                            </div>
                        ) : resume ? (
                            <div className="card resume-output">
                                <div className="output-header">
                                    <h3>Generated Resume</h3>
                                    <button className="btn btn-secondary btn-sm" onClick={copyToClipboard}>Copy</button>
                                </div>
                                <div className="resume-content">{resume}</div>
                            </div>
                        ) : (
                            <div className="card" style={{ textAlign: 'center', padding: '3rem', opacity: 0.6 }}>
                                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}></div>
                                <p>Your generated resume will appear here</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <style jsx>{`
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
