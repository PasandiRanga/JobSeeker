'use client';
import { useState, useEffect } from 'react';

export default function AdminJobsPage() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [jobs, setJobs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [actionLoading, setActionLoading] = useState<string | null>(null);

    useEffect(() => {
        fetch('/api/admin/jobs')
            .then(r => { if (!r.ok) throw new Error('Access denied'); return r.json(); })
            .then(data => { setJobs(data.jobs || []); setLoading(false); })
            .catch(err => { setError(err.message); setLoading(false); });
    }, []);

    const handleAction = async (jobId: string, action: 'approve' | 'reject') => {
        setActionLoading(jobId);
        try {
            const res = await fetch('/api/admin/jobs', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ jobId, action }),
            });
            if (!res.ok) throw new Error('Action failed');
            setJobs(jobs.filter(j => j.id !== jobId));
        } catch (err: unknown) {
            alert(err instanceof Error ? err.message : 'Action failed');
        } finally { setActionLoading(null); }
    };

    if (error) return (
        <div className="page-wrapper">
            <div className="container">
                <div className="empty-state">
                    <div className="empty-state-title">Access Denied</div>
                    <p>You need admin privileges to access this page.</p>
                </div>
            </div>
        </div>
    );

    return (
        <div className="page-wrapper">
            <div className="container fade-in">
                <h1 className="page-title">Job Moderation</h1>
                <p className="page-subtitle">Review and approve pending job submissions</p>

                {loading ? (
                    <div className="skeleton" style={{ height: '300px' }} />
                ) : jobs.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-state-title">No pending jobs</div>
                        <p>All job submissions have been reviewed.</p>
                    </div>
                ) : (
                    <div style={{ display: 'grid', gap: '1rem' }}>
                        {jobs.map(job => (
                            <div key={job.id} className="card" style={{ padding: '1.25rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
                                    <div style={{ flex: 1 }}>
                                        <h3 style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.35rem' }}>{job.title}</h3>
                                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.88rem', marginBottom: '0.5rem' }}>
                                            {job.company} — {job.location}
                                        </p>
                                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                            <span className="badge">{job.jobType}</span>
                                            {job.contactEmail && <span className="badge">{job.contactEmail}</span>}
                                            <span className="badge" style={{ background: 'rgba(245,158,11,0.1)', color: '#f59e0b' }}>
                                                {job.authorId ? 'Authenticated' : 'Anonymous'}
                                            </span>
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                                        <button
                                            className="btn btn-primary btn-sm"
                                            onClick={() => handleAction(job.id, 'approve')}
                                            disabled={actionLoading === job.id}
                                        >
                                            {actionLoading === job.id ? '...' : 'Approve'}
                                        </button>
                                        <button
                                            className="btn btn-sm"
                                            style={{ background: 'rgba(239,68,68,0.1)', color: '#ef4444' }}
                                            onClick={() => handleAction(job.id, 'reject')}
                                            disabled={actionLoading === job.id}
                                        >
                                            Reject
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
