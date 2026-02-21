'use client';
import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/AuthContext';

const JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance'];
const EXP_LEVELS = ['ENTRY', 'MID', 'SENIOR', 'LEAD', 'EXECUTIVE'];
const CATEGORIES = ['Engineering', 'Design', 'Product', 'Marketing', 'Data & ML', 'Developer Relations', 'Content', 'Customer Support', 'Sales', 'Infrastructure', 'Security', 'People & HR', 'Finance'];
const CURRENCIES = ['USD', 'EUR', 'GBP', 'CAD', 'AUD'];

export default function PostJobPage() {
    const { user } = useAuth();
    const [form, setForm] = useState({
        title: '', description: '', company: '', location: '', jobType: 'Full-time',
        skills: '', salaryMin: '', salaryMax: '', currency: 'USD', timezone: '',
        visaSponsorship: false, experienceLevel: 'MID', category: '', applyUrl: '', contactEmail: '',
    });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState<{ message: string; editLink?: string } | null>(null);
    const [error, setError] = useState('');

    useEffect(() => {
        if (user?.email) setForm(f => ({ ...f, contactEmail: user.email }));
    }, [user]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const payload = {
            ...form,
            skills: form.skills.split(',').map(s => s.trim()).filter(Boolean),
            salaryMin: form.salaryMin ? parseInt(form.salaryMin) : null,
            salaryMax: form.salaryMax ? parseInt(form.salaryMax) : null,
        };

        try {
            const endpoint = user ? '/api/jobs' : '/api/jobs/public-post';
            const res = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Failed to post job');
            setSuccess({ message: data.message, editLink: data.editLink });
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="page-wrapper">
                <div className="container fade-in" style={{ maxWidth: '600px', textAlign: 'center', padding: '4rem 1rem' }}>
                    <div className="card" style={{ padding: '3rem' }}>
                        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '1rem', color: 'var(--color-primary)' }}>
                            Job Submitted
                        </h1>
                        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                            {success.message}
                        </p>
                        {success.editLink && (
                            <div style={{ background: 'rgba(37,99,235,0.08)', border: '1px solid rgba(37,99,235,0.2)', borderRadius: 'var(--radius-md)', padding: '1rem', marginBottom: '1.5rem' }}>
                                <p style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Save your edit link:</p>
                                <code style={{ fontSize: '0.8rem', wordBreak: 'break-all', color: 'var(--color-primary)' }}>
                                    {window.location.origin}{success.editLink}
                                </code>
                                <p style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', marginTop: '0.5rem' }}>
                                    This link was also sent to your email. Keep it safe — it is the only way to edit your anonymous post.
                                </p>
                            </div>
                        )}
                        <a href="/jobs" className="btn btn-primary">Browse Jobs</a>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="page-wrapper">
            <div className="container fade-in" style={{ maxWidth: '780px' }}>
                <h1 className="page-title">Post a Job</h1>
                <p className="page-subtitle">
                    {user ? 'Your job will be published immediately.' : 'Post anonymously — no account required. Jobs are reviewed before publishing.'}
                </p>

                {error && <div className="error-msg" style={{ marginBottom: '1rem' }}>{error}</div>}

                <form onSubmit={handleSubmit}>
                    {/* Job Details */}
                    <div className="card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
                        <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--color-border)' }}>Job Details</h2>

                        <div style={{ display: 'grid', gap: '1rem' }}>
                            <div>
                                <label className="form-label">Job Title *</label>
                                <input className="form-input" placeholder="e.g. Senior Frontend Engineer" required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
                            </div>

                            <div>
                                <label className="form-label">Description *</label>
                                <textarea className="form-input" rows={6} placeholder="Describe the role, responsibilities, and requirements..." required value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} style={{ resize: 'vertical' }} />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label className="form-label">Location *</label>
                                    <input className="form-input" placeholder="e.g. Remote - Worldwide" required value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} />
                                </div>
                                <div>
                                    <label className="form-label">Timezone</label>
                                    <input className="form-input" placeholder="e.g. UTC-5 to UTC+3" value={form.timezone} onChange={e => setForm({ ...form, timezone: e.target.value })} />
                                </div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label className="form-label">Job Type *</label>
                                    <select className="form-select" value={form.jobType} onChange={e => setForm({ ...form, jobType: e.target.value })}>
                                        {JOB_TYPES.map(t => <option key={t}>{t}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="form-label">Experience Level</label>
                                    <select className="form-select" value={form.experienceLevel} onChange={e => setForm({ ...form, experienceLevel: e.target.value })}>
                                        {EXP_LEVELS.map(l => <option key={l} value={l}>{l.charAt(0) + l.slice(1).toLowerCase()}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="form-label">Category</label>
                                    <select className="form-select" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                                        <option value="">Select...</option>
                                        {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="form-label">Skills (comma-separated)</label>
                                <input className="form-input" placeholder="e.g. React, TypeScript, Node.js" value={form.skills} onChange={e => setForm({ ...form, skills: e.target.value })} />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label className="form-label">Salary Min</label>
                                    <input className="form-input" type="number" placeholder="e.g. 80000" value={form.salaryMin} onChange={e => setForm({ ...form, salaryMin: e.target.value })} />
                                </div>
                                <div>
                                    <label className="form-label">Salary Max</label>
                                    <input className="form-input" type="number" placeholder="e.g. 120000" value={form.salaryMax} onChange={e => setForm({ ...form, salaryMax: e.target.value })} />
                                </div>
                                <div>
                                    <label className="form-label">Currency</label>
                                    <select className="form-select" value={form.currency} onChange={e => setForm({ ...form, currency: e.target.value })}>
                                        {CURRENCIES.map(c => <option key={c}>{c}</option>)}
                                    </select>
                                </div>
                            </div>

                            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                                <input type="checkbox" checked={form.visaSponsorship} onChange={e => setForm({ ...form, visaSponsorship: e.target.checked })} />
                                Visa sponsorship available
                            </label>
                        </div>
                    </div>

                    {/* Company Details */}
                    <div className="card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
                        <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--color-border)' }}>Company Details</h2>
                        <div style={{ display: 'grid', gap: '1rem' }}>
                            <div>
                                <label className="form-label">Company Name *</label>
                                <input className="form-input" placeholder="e.g. TechFlow Inc." required value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} />
                            </div>
                            <div>
                                <label className="form-label">Apply URL</label>
                                <input className="form-input" type="url" placeholder="https://yourcompany.com/careers/role" value={form.applyUrl} onChange={e => setForm({ ...form, applyUrl: e.target.value })} />
                            </div>
                            {!user && (
                                <div>
                                    <label className="form-label">Contact Email *</label>
                                    <input className="form-input" type="email" placeholder="hiring@yourcompany.com" required={!user} value={form.contactEmail} onChange={e => setForm({ ...form, contactEmail: e.target.value })} />
                                    <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>We will send you an edit link for this job post.</p>
                                </div>
                            )}
                        </div>
                    </div>

                    <button className="btn btn-primary" type="submit" disabled={loading} style={{ width: '100%', padding: '0.85rem' }}>
                        {loading ? 'Submitting...' : 'Post Job'}
                    </button>
                </form>
            </div>
        </div>
    );
}
