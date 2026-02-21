'use client';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

const JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance'];
const EXP_LEVELS = ['ENTRY', 'MID', 'SENIOR', 'LEAD', 'EXECUTIVE'];
const CATEGORIES = ['Engineering', 'Design', 'Product', 'Marketing', 'Data & ML', 'Developer Relations', 'Content', 'Customer Support', 'Sales', 'Infrastructure', 'Security', 'People & HR', 'Finance'];

export default function EditMyJobPage() {
    const { id } = useParams();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [job, setJob] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        fetch(`/api/jobs/${id}`)
            .then(r => { if (!r.ok) throw new Error('Job not found'); return r.json(); })
            .then(data => { setJob(data); setLoading(false); })
            .catch(err => { setError(err.message); setLoading(false); });
    }, [id]);

    const handleSave = async () => {
        setSaving(true); setError(''); setSuccess('');
        try {
            const res = await fetch(`/api/jobs/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title: job.title,
                    description: job.description,
                    company: job.company,
                    location: job.location,
                    jobType: job.jobType,
                    skills: job.skills,
                    salaryMin: job.salaryMin,
                    salaryMax: job.salaryMax,
                    currency: job.currency,
                    timezone: job.timezone,
                    visaSponsorship: job.visaSponsorship,
                    experienceLevel: job.experienceLevel,
                    category: job.category,
                    applyUrl: job.applyUrl,
                }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error);
            setSuccess('Job updated successfully!');
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : 'Failed to save');
        } finally { setSaving(false); }
    };

    if (loading) return <div className="page-wrapper"><div className="container"><div className="skeleton" style={{ height: '400px' }} /></div></div>;
    if (error && !job) return <div className="page-wrapper"><div className="container"><div className="empty-state"><div className="empty-state-title">{error}</div></div></div></div>;
    if (!job) return null;

    return (
        <div className="page-wrapper">
            <div className="container fade-in" style={{ maxWidth: '780px' }}>
                <Link href="/dashboard/jobs" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: 'var(--color-text-secondary)', fontSize: '0.9rem', textDecoration: 'none' }}>
                    ← Back to My Jobs
                </Link>

                <h1 className="page-title">Edit Job</h1>

                {error && <div className="error-msg" style={{ marginBottom: '1rem' }}>{error}</div>}
                {success && <div style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', color: '#22c55e', marginBottom: '1rem', fontWeight: 600, fontSize: '0.9rem' }}>{success}</div>}

                <div className="card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
                    <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--color-border)' }}>Job Details</h2>
                    <div style={{ display: 'grid', gap: '1rem' }}>
                        <div>
                            <label className="form-label">Job Title</label>
                            <input className="form-input" value={job.title} onChange={e => setJob({ ...job, title: e.target.value })} />
                        </div>
                        <div>
                            <label className="form-label">Description</label>
                            <textarea className="form-input" rows={6} value={job.description} onChange={e => setJob({ ...job, description: e.target.value })} style={{ resize: 'vertical' }} />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div>
                                <label className="form-label">Location</label>
                                <input className="form-input" value={job.location} onChange={e => setJob({ ...job, location: e.target.value })} />
                            </div>
                            <div>
                                <label className="form-label">Timezone</label>
                                <input className="form-input" value={job.timezone || ''} onChange={e => setJob({ ...job, timezone: e.target.value })} />
                            </div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                            <div>
                                <label className="form-label">Job Type</label>
                                <select className="form-select" value={job.jobType} onChange={e => setJob({ ...job, jobType: e.target.value })}>
                                    {JOB_TYPES.map(t => <option key={t}>{t}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="form-label">Experience Level</label>
                                <select className="form-select" value={job.experienceLevel} onChange={e => setJob({ ...job, experienceLevel: e.target.value })}>
                                    {EXP_LEVELS.map(l => <option key={l} value={l}>{l.charAt(0) + l.slice(1).toLowerCase()}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="form-label">Category</label>
                                <select className="form-select" value={job.category || ''} onChange={e => setJob({ ...job, category: e.target.value })}>
                                    <option value="">Select...</option>
                                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
                    <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--color-border)' }}>Company Details</h2>
                    <div style={{ display: 'grid', gap: '1rem' }}>
                        <div>
                            <label className="form-label">Company Name</label>
                            <input className="form-input" value={job.company} onChange={e => setJob({ ...job, company: e.target.value })} />
                        </div>
                        <div>
                            <label className="form-label">Apply URL</label>
                            <input className="form-input" value={job.applyUrl || ''} onChange={e => setJob({ ...job, applyUrl: e.target.value })} />
                        </div>
                    </div>
                </div>

                <button className="btn btn-primary" onClick={handleSave} disabled={saving} style={{ width: '100%', padding: '0.85rem' }}>
                    {saving ? 'Saving...' : 'Save Changes'}
                </button>
            </div>
        </div>
    );
}
