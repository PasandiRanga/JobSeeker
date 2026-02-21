'use client';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

const JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance'];
const EXP_LEVELS = ['ENTRY', 'MID', 'SENIOR', 'LEAD', 'EXECUTIVE'];
const CATEGORIES = ['Engineering', 'Design', 'Product', 'Marketing', 'Data & ML', 'Developer Relations', 'Content', 'Customer Support', 'Sales', 'Infrastructure', 'Security', 'People & HR', 'Finance'];

function EditJobForm() {
    const searchParams = useSearchParams();
    const token = searchParams.get('token');

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [job, setJob] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [deleted, setDeleted] = useState(false);

    useEffect(() => {
        if (!token) { setError('No edit token provided'); setLoading(false); return; }
        fetch(`/api/jobs/edit-with-token?token=${token}`)
            .then(r => { if (!r.ok) throw new Error('Invalid or expired token'); return r.json(); })
            .then(data => { setJob(data); setLoading(false); })
            .catch(err => { setError(err.message); setLoading(false); });
    }, [token]);

    const handleSave = async () => {
        setSaving(true); setError(''); setSuccess('');
        try {
            const res = await fetch('/api/jobs/edit-with-token', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    token,
                    title: job.title,
                    description: job.description,
                    company: job.company,
                    location: job.location,
                    jobType: job.jobType,
                    contactEmail: job.contactEmail,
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

    const handleDelete = async () => {
        if (!confirm('Are you sure you want to delete this job post? This cannot be undone.')) return;
        try {
            const res = await fetch(`/api/jobs/edit-with-token?token=${token}`, { method: 'DELETE' });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error);
            setDeleted(true);
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : 'Failed to delete');
        }
    };

    if (loading) return <div className="page-wrapper"><div className="container"><div className="skeleton" style={{ height: '400px' }} /></div></div>;
    if (deleted) return (
        <div className="page-wrapper">
            <div className="container fade-in" style={{ textAlign: 'center', padding: '4rem 1rem' }}>
                <div className="card" style={{ padding: '3rem', maxWidth: '500px', margin: '0 auto' }}>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1rem' }}>Job Deleted</h1>
                    <p style={{ color: 'var(--color-text-secondary)' }}>Your job post has been removed.</p>
                    <a href="/jobs" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>Browse Jobs</a>
                </div>
            </div>
        </div>
    );
    if (error && !job) return (
        <div className="page-wrapper">
            <div className="container fade-in" style={{ textAlign: 'center', padding: '4rem 1rem' }}>
                <div className="card" style={{ padding: '3rem', maxWidth: '500px', margin: '0 auto' }}>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1rem', color: 'var(--color-danger)' }}>Invalid Token</h1>
                    <p style={{ color: 'var(--color-text-secondary)' }}>{error}</p>
                </div>
            </div>
        </div>
    );
    if (!job) return null;

    return (
        <div className="page-wrapper">
            <div className="container fade-in" style={{ maxWidth: '780px' }}>
                <h1 className="page-title">Edit Job Post</h1>
                <p className="page-subtitle">Update your anonymous job listing using your secure edit link.</p>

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
                        <div>
                            <label className="form-label">Contact Email</label>
                            <input className="form-input" type="email" value={job.contactEmail || ''} onChange={e => setJob({ ...job, contactEmail: e.target.value })} />
                        </div>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <button className="btn btn-primary" onClick={handleSave} disabled={saving} style={{ flex: 1, padding: '0.85rem' }}>
                        {saving ? 'Saving...' : 'Save Changes'}
                    </button>
                    <button className="btn" onClick={handleDelete} style={{ padding: '0.85rem', background: 'rgba(239,68,68,0.1)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.3)' }}>
                        Delete Job
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function EditJobPage() {
    return (
        <Suspense fallback={<div className="page-wrapper"><div className="container"><div className="skeleton" style={{ height: '400px' }} /></div></div>}>
            <EditJobForm />
        </Suspense>
    );
}
