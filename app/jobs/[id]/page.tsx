'use client';

import { useEffect, useState, use } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/AuthContext';

interface Job {
    id: string;
    title: string;
    description: string;
    company: string;
    location: string;
    jobType: string;
    skills: string[];
    salary: string | null;
    salaryMin: number | null;
    salaryMax: number | null;
    timezone: string | null;
    visaSponsorship: boolean;
    experienceLevel: string;
    category: string | null;
    applyUrl: string | null;
    createdAt: string;
    companyRef: { id: string; name: string; industry: string } | null;
}

export default function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const { user } = useAuth();
    const [job, setJob] = useState<Job | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        fetch(`/api/jobs/${id}`)
            .then(res => res.json())
            .then(data => { setJob(data.job); setLoading(false); })
            .catch(() => setLoading(false));
    }, [id]);

    const saveJob = async () => {
        if (!user || !job) return;
        setSaving(true);
        const res = await fetch('/api/saved-jobs', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ jobId: job.id }) });
        if (res.ok) setSaved(true);
        setSaving(false);
    };

    if (loading) return <div className="page-wrapper"><div className="container"><div className="skeleton" style={{ height: '400px' }} /></div></div>;
    if (!job) return <div className="page-wrapper"><div className="container"><div className="empty-state"><div className="empty-state-title">Job not found</div></div></div></div>;

    return (
        <div className="page-wrapper">
            <div className="container fade-in">
                <Link href="/jobs" className="back-link">← Back to Jobs</Link>

                <div className="job-detail-layout">
                    <div className="job-main">
                        <div className="card job-header-card">
                            <div className="job-header-top">
                                <div className="company-initials">{job.company.charAt(0)}</div>
                                <div>
                                    <h1 className="job-title">{job.title}</h1>
                                    <div className="job-company-row">
                                        {job.companyRef ? (
                                            <Link href={`/companies/${job.companyRef.id}`} className="company-link">{job.company}</Link>
                                        ) : <span>{job.company}</span>}
                                        <span className="separator">•</span>
                                        <span>{job.location}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="job-badges">
                                <span className="badge badge-primary">{job.jobType}</span>
                                <span className="badge badge-accent">{job.experienceLevel}</span>
                                {job.category && <span className="badge">{job.category}</span>}
                                {job.visaSponsorship && <span className="badge" style={{ background: 'var(--color-success)', color: '#fff' }}>Visa Sponsorship</span>}
                            </div>

                            <div className="job-highlights">
                                {job.salary && <div className="highlight"><div><div className="highlight-label">Salary</div><div className="highlight-value">{job.salary}</div></div></div>}
                                {job.timezone && <div className="highlight"><div><div className="highlight-label">Timezone</div><div className="highlight-value">{job.timezone}</div></div></div>}
                                <div className="highlight"><div><div className="highlight-label">Type</div><div className="highlight-value">{job.jobType}</div></div></div>
                                <div className="highlight"><div><div className="highlight-label">Level</div><div className="highlight-value">{job.experienceLevel}</div></div></div>
                            </div>
                        </div>

                        <div className="card">
                            <h2>About the Role</h2>
                            <div className="job-description">{job.description}</div>
                        </div>

                        <div className="card">
                            <h2>Required Skills</h2>
                            <div className="skills-grid">
                                {job.skills.map(s => <span key={s} className="badge badge-accent">{s}</span>)}
                            </div>
                        </div>
                    </div>

                    <aside className="job-sidebar">
                        <div className="card sidebar-apply">
                            <div className="sidebar-actions">
                                {job.applyUrl && (
                                    <a href={job.applyUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ width: '100%' }}>
                                        Apply Now →
                                    </a>
                                )}
                                {user ? (
                                    <button className={`btn ${saved ? 'btn-secondary' : 'btn-primary'}`} style={{ width: '100%', background: saved ? 'var(--color-success)' : undefined }} onClick={saveJob} disabled={saving || saved}>
                                        {saved ? 'Saved to Dashboard' : saving ? 'Saving...' : 'Save Job'}
                                    </button>
                                ) : (
                                    <Link href="/login" className="btn btn-secondary" style={{ width: '100%', textAlign: 'center' }}>Login to Save</Link>
                                )}
                            </div>
                            <div className="sidebar-meta">
                                <div>Posted {new Date(job.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</div>
                            </div>
                        </div>

                        {job.companyRef && (
                            <Link href={`/companies/${job.companyRef.id}`} style={{ textDecoration: 'none' }}>
                                <div className="card sidebar-company">
                                    <div className="sc-header">
                                        <div className="sc-logo">{job.company.charAt(0)}</div>
                                        <div><div className="sc-name">{job.company}</div><div className="sc-industry">{job.companyRef.industry}</div></div>
                                    </div>
                                    <span style={{ fontSize: '0.85rem', color: 'var(--color-primary-light)' }}>View Company Profile →</span>
                                </div>
                            </Link>
                        )}

                        {user && (
                            <Link href={`/tools/cover-letter?jobId=${job.id}&jobTitle=${encodeURIComponent(job.title)}&company=${encodeURIComponent(job.company)}`} style={{ textDecoration: 'none' }}>
                                <div className="card sidebar-ai">
                                    <span>Generate Cover Letter</span>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>AI-powered, tailored to this role</span>
                                </div>
                            </Link>
                        )}
                    </aside>
                </div>
            </div>

            <style jsx>{`
        .back-link { display: inline-flex; align-items: center; gap: 0.5rem; margin-bottom: 1.5rem; color: var(--color-text-secondary); font-size: 0.9rem; text-decoration: none; }
        .job-detail-layout { display: grid; grid-template-columns: 1fr 320px; gap: 1.5rem; align-items: start; }
        .job-main { display: flex; flex-direction: column; gap: 1.25rem; }
        .job-header-card h2, .card h2 { font-size: 1.1rem; font-weight: 700; margin-bottom: 0.75rem; }
        .job-header-top { display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem; }
        .company-initials { width: 56px; height: 56px; border-radius: var(--radius-lg); background: linear-gradient(135deg, var(--color-primary), var(--color-accent)); color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 1.4rem; flex-shrink: 0; }
        .job-title { font-size: 1.6rem; font-weight: 800; }
        .job-company-row { color: var(--color-text-secondary); font-size: 0.9rem; display: flex; align-items: center; gap: 0.5rem; }
        .company-link { color: var(--color-primary-light); text-decoration: none; font-weight: 600; }
        .company-link:hover { text-decoration: underline; }
        .separator { color: var(--color-text-muted); }
        .job-badges { display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 1rem; }
        .job-highlights { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.75rem; }
        .highlight { display: flex; align-items: center; gap: 0.5rem; padding: 0.6rem 0.75rem; background: var(--color-bg-secondary); border-radius: var(--radius-md); }
        .highlight-icon { font-size: 1.2rem; }
        .highlight-label { font-size: 0.7rem; color: var(--color-text-muted); text-transform: uppercase; letter-spacing: 0.05em; }
        .highlight-value { font-size: 0.9rem; font-weight: 600; color: var(--color-text); }
        .job-description { color: var(--color-text-secondary); line-height: 1.8; font-size: 0.95rem; white-space: pre-line; }
        .skills-grid { display: flex; gap: 0.5rem; flex-wrap: wrap; }
        .job-sidebar { display: flex; flex-direction: column; gap: 1rem; position: sticky; top: 85px; }
        .sidebar-apply { display: flex; flex-direction: column; gap: 0.75rem; }
        .sidebar-actions { display: flex; flex-direction: column; gap: 0.5rem; }
        .sidebar-meta { font-size: 0.8rem; color: var(--color-text-muted); text-align: center; }
        .sidebar-company { cursor: pointer; display: flex; flex-direction: column; gap: 0.5rem; }
        .sc-header { display: flex; align-items: center; gap: 0.5rem; }
        .sc-logo { width: 36px; height: 36px; border-radius: var(--radius-md); background: linear-gradient(135deg, var(--color-primary), var(--color-accent)); color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.95rem; }
        .sc-name { font-weight: 600; font-size: 0.9rem; }
        .sc-industry { font-size: 0.75rem; color: var(--color-text-muted); }
        .sidebar-ai { cursor: pointer; display: flex; flex-direction: column; gap: 0.25rem; background: linear-gradient(135deg, rgba(37,99,235,0.1), rgba(59,130,246,0.1)) !important; border: 1px solid rgba(37,99,235,0.3) !important; font-weight: 600; font-size: 0.9rem; }
        @media (max-width: 900px) { .job-detail-layout { grid-template-columns: 1fr; } .job-sidebar { position: static; } .job-highlights { grid-template-columns: repeat(2,1fr); } }
        @media (max-width: 480px) { .job-highlights { grid-template-columns: 1fr; } }
      `}</style>
        </div>
    );
}
