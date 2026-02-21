'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function MyJobsPage() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [jobs, setJobs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/dashboard/my-jobs')
            .then(r => r.json())
            .then(data => { setJobs(data.jobs || []); setLoading(false); })
            .catch(() => setLoading(false));
    }, []);

    const deleteJob = async (id: string) => {
        if (!confirm('Delete this job post?')) return;
        const res = await fetch(`/api/jobs/${id}`, { method: 'DELETE' });
        if (res.ok) setJobs(jobs.filter(j => j.id !== id));
    };

    return (
        <div className="page-wrapper">
            <div className="container fade-in">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                    <div>
                        <h1 className="page-title" style={{ marginBottom: '0.25rem' }}>My Posted Jobs</h1>
                        <p className="page-subtitle">Manage the jobs you have posted</p>
                    </div>
                    <Link href="/post-job" className="btn btn-primary">Post New Job</Link>
                </div>

                {loading ? (
                    <div className="skeleton" style={{ height: '300px' }} />
                ) : jobs.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-state-title">No jobs posted yet</div>
                        <p>Post your first job to start attracting candidates.</p>
                        <Link href="/post-job" className="btn btn-primary" style={{ marginTop: '1rem' }}>Post a Job</Link>
                    </div>
                ) : (
                    <div style={{ display: 'grid', gap: '1rem' }}>
                        {jobs.map(job => (
                            <div key={job.id} className="card" style={{ padding: '1.25rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
                                    <div style={{ flex: 1 }}>
                                        <h3 style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.35rem' }}>{job.title}</h3>
                                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.88rem' }}>
                                            {job.company} - {job.location}
                                        </p>
                                        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                                            <span className="badge">{job.jobType}</span>
                                            <span className="badge" style={{
                                                background: job.isPublished ? 'rgba(34,197,94,0.1)' : 'rgba(245,158,11,0.1)',
                                                color: job.isPublished ? '#22c55e' : '#f59e0b',
                                            }}>
                                                {job.isPublished ? 'Published' : 'Pending Review'}
                                            </span>
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                                        <Link href={`/dashboard/jobs/${job.id}/edit`} className="btn btn-secondary btn-sm">Edit</Link>
                                        <button className="btn btn-sm" style={{ background: 'rgba(239,68,68,0.1)', color: '#ef4444' }} onClick={() => deleteJob(job.id)}>Delete</button>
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
