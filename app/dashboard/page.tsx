'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/lib/AuthContext';
import Link from 'next/link';

interface SavedJob {
    id: string;
    status: string;
    notes: string | null;
    appliedAt: string | null;
    interviewDate: string | null;
    createdAt: string;
    job: { id: string; title: string; company: string; location: string; jobType: string; salary: string | null; experienceLevel: string; companyRef: { id: string } | null };
}

export default function DashboardPage() {
    const { user } = useAuth();
    const [savedJobs, setSavedJobs] = useState<SavedJob[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('ALL');

    useEffect(() => {
        fetch('/api/saved-jobs')
            .then(res => res.json())
            .then(data => { setSavedJobs(data.savedJobs || []); setLoading(false); })
            .catch(() => setLoading(false));
    }, []);

    const updateStatus = async (savedJobId: string, status: string) => {
        await fetch('/api/saved-jobs', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ savedJobId, status, ...(status === 'APPLIED' ? { appliedAt: new Date().toISOString() } : {}) }) });
        setSavedJobs(prev => prev.map(sj => sj.id === savedJobId ? { ...sj, status, ...(status === 'APPLIED' ? { appliedAt: new Date().toISOString() } : {}) } : sj));
    };

    const updateNotes = async (savedJobId: string, notes: string) => {
        await fetch('/api/saved-jobs', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ savedJobId, notes }) });
        setSavedJobs(prev => prev.map(sj => sj.id === savedJobId ? { ...sj, notes } : sj));
    };

    const removeJob = async (savedJobId: string) => {
        await fetch(`/api/saved-jobs?id=${savedJobId}`, { method: 'DELETE' });
        setSavedJobs(prev => prev.filter(sj => sj.id !== savedJobId));
    };

    const stats = {
        total: savedJobs.length,
        saved: savedJobs.filter(j => j.status === 'SAVED').length,
        applied: savedJobs.filter(j => j.status === 'APPLIED').length,
        interviewing: savedJobs.filter(j => j.status === 'INTERVIEWING').length,
        offers: savedJobs.filter(j => j.status === 'OFFER').length,
        rejected: savedJobs.filter(j => j.status === 'REJECTED').length,
    };

    const filteredJobs = filter === 'ALL' ? savedJobs : savedJobs.filter(j => j.status === filter);
    const statusColors: Record<string, string> = { SAVED: '#2563eb', APPLIED: '#3b82f6', INTERVIEWING: '#f59e0b', OFFER: '#22c55e', REJECTED: '#ef4444' };

    if (!user) return null;

    return (
        <div className="page-wrapper">
            <div className="container fade-in">
                <div className="dash-header">
                    <div>
                        <h1 className="page-title">Dashboard</h1>
                        <p className="page-subtitle">Track your applications, manage your pipeline</p>
                    </div>
                    <div className="dash-actions">
                        <Link href="/jobs" className="btn btn-primary btn-sm">Browse Jobs</Link>
                        <Link href="/tools" className="btn btn-secondary btn-sm">AI Tools</Link>
                    </div>
                </div>

                {/* Stats */}
                <div className="stats-grid">
                    {[
                        { label: 'Total', value: stats.total, color: '#1e40af' },
                        { label: 'Saved', value: stats.saved, color: '#2563eb' },
                        { label: 'Applied', value: stats.applied, color: '#3b82f6' },
                        { label: 'Interviewing', value: stats.interviewing, color: '#f59e0b' },
                        { label: 'Offers', value: stats.offers, color: '#22c55e' },
                        { label: 'Rejected', value: stats.rejected, color: '#ef4444' },
                    ].map(s => (
                        <div key={s.label} className="stat-card card" style={{ borderLeft: `3px solid ${s.color}` }}>
                            <div className="stat-value">{s.value}</div>
                            <div className="stat-label">{s.label}</div>
                        </div>
                    ))}
                </div>

                {/* Pipeline visualization */}
                <div className="pipeline card">
                    <h3 style={{ marginBottom: '0.75rem' }}>Application Pipeline</h3>
                    <div className="pipeline-bar">
                        {stats.total > 0 ? Object.entries({ SAVED: stats.saved, APPLIED: stats.applied, INTERVIEWING: stats.interviewing, OFFER: stats.offers, REJECTED: stats.rejected }).map(([status, count]) =>
                            count > 0 ? <div key={status} className="pipeline-segment" style={{ width: `${(count / stats.total) * 100}%`, background: statusColors[status] }} title={`${status}: ${count}`}><span>{count}</span></div> : null
                        ) : <div style={{ textAlign: 'center', color: 'var(--color-text-muted)', padding: '0.5rem' }}>No data yet</div>}
                    </div>
                </div>

                {/* Filter tabs */}
                <div className="filter-tabs">
                    {['ALL', 'SAVED', 'APPLIED', 'INTERVIEWING', 'OFFER', 'REJECTED'].map(f => (
                        <button key={f} className={`filter-tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
                            {f === 'ALL' ? 'All' : f.charAt(0) + f.slice(1).toLowerCase()} {f === 'ALL' ? `(${stats.total})` : `(${savedJobs.filter(j => f === 'ALL' || j.status === f).length})`}
                        </button>
                    ))}
                </div>

                {/* Jobs list */}
                {loading ? (
                    <div className="skeleton" style={{ height: '300px' }} />
                ) : filteredJobs.length === 0 ? (
                    <div className="empty-state card">
                        <div className="empty-state-title">No items</div>
                        <div className="empty-state-title">{filter === 'ALL' ? 'No saved jobs yet' : `No ${filter.toLowerCase()} jobs`}</div>
                        <Link href="/jobs" className="btn btn-primary btn-sm" style={{ marginTop: '0.75rem' }}>Browse Jobs</Link>
                    </div>
                ) : (
                    <div className="dash-jobs">
                        {filteredJobs.map(sj => (
                            <div key={sj.id} className="dash-job-card card">
                                <div className="djc-main">
                                    <div className="djc-header">
                                        <Link href={`/jobs/${sj.job.id}`} className="djc-title">{sj.job.title}</Link>
                                        <span className="djc-status" style={{ background: `${statusColors[sj.status]}22`, color: statusColors[sj.status] }}>{sj.status}</span>
                                    </div>
                                    <div className="djc-meta">
                                        {sj.job.companyRef ? <Link href={`/companies/${sj.job.companyRef.id}`} className="djc-company">{sj.job.company}</Link> : <span>{sj.job.company}</span>}
                                        <span>•</span><span>{sj.job.location}</span>
                                        {sj.job.salary && <><span>•</span><span style={{ color: 'var(--color-success)' }}>{sj.job.salary}</span></>}
                                    </div>
                                    <div className="djc-controls">
                                        <select className="form-select form-select-sm" value={sj.status} onChange={e => updateStatus(sj.id, e.target.value)}>
                                            <option value="SAVED">Saved</option>
                                            <option value="APPLIED">Applied</option>
                                            <option value="INTERVIEWING">Interviewing</option>
                                            <option value="OFFER">Offer</option>
                                            <option value="REJECTED">Rejected</option>
                                        </select>
                                        <input className="form-input form-input-sm" placeholder="Add notes..." defaultValue={sj.notes || ''} onBlur={e => updateNotes(sj.id, e.target.value)} style={{ flex: 1 }} />
                                        <button className="btn btn-sm" style={{ background: 'rgba(239,68,68,0.1)', color: '#ef4444', flexShrink: 0 }} onClick={() => removeJob(sj.id)}>Remove</button>
                                    </div>
                                    {sj.appliedAt && <div className="djc-date">Applied: {new Date(sj.appliedAt).toLocaleDateString()}</div>}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <style jsx>{`
        .dash-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.5rem; flex-wrap: wrap; gap: 1rem; }
        .dash-actions { display: flex; gap: 0.5rem; }
        .stats-grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 0.75rem; margin-bottom: 1.5rem; }
        .stat-card { text-align: center; padding: 0.75rem 0.5rem; }
        .stat-card:hover { transform: none; }
        .stat-icon { font-size: 1.2rem; margin-bottom: 0.25rem; }
        .stat-value { font-size: 1.5rem; font-weight: 800; }
        .stat-label { font-size: 0.7rem; color: var(--color-text-muted); text-transform: uppercase; letter-spacing: 0.05em; }
        .pipeline { margin-bottom: 1.5rem; }
        .pipeline:hover { transform: none; }
        .pipeline h3 { font-size: 0.9rem; font-weight: 700; }
        .pipeline-bar { display: flex; height: 32px; border-radius: var(--radius-md); overflow: hidden; }
        .pipeline-segment { display: flex; align-items: center; justify-content: center; font-size: 0.75rem; font-weight: 700; color: #fff; min-width: 28px; transition: width 0.3s ease; }
        .filter-tabs { display: flex; gap: 0.35rem; margin-bottom: 1.25rem; overflow-x: auto; padding-bottom: 0.25rem; }
        .filter-tab { padding: 0.4rem 0.75rem; border-radius: var(--radius-md); border: 1px solid var(--color-border); background: transparent; color: var(--color-text-secondary); cursor: pointer; font-size: 0.8rem; font-family: var(--font-sans); white-space: nowrap; transition: all 0.15s; }
        .filter-tab.active { background: var(--color-primary); color: #fff; border-color: var(--color-primary); }
        .filter-tab:hover { border-color: var(--color-primary); }
        .dash-jobs { display: flex; flex-direction: column; gap: 0.75rem; }
        .dash-job-card { padding: 1rem 1.25rem; }
        .dash-job-card:hover { transform: none; }
        .djc-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.4rem; }
        .djc-title { font-weight: 700; font-size: 1rem; color: var(--color-text); text-decoration: none; }
        .djc-title:hover { color: var(--color-primary-light); }
        .djc-status { padding: 0.15rem 0.5rem; border-radius: var(--radius-sm); font-size: 0.7rem; font-weight: 700; }
        .djc-meta { display: flex; gap: 0.4rem; align-items: center; font-size: 0.8rem; color: var(--color-text-muted); margin-bottom: 0.6rem; flex-wrap: wrap; }
        .djc-company { color: var(--color-primary-light); text-decoration: none; font-weight: 500; }
        .djc-controls { display: flex; gap: 0.5rem; align-items: center; }
        .form-select-sm, .form-input-sm { font-size: 0.8rem; padding: 0.3rem 0.5rem; }
        .djc-date { font-size: 0.75rem; color: var(--color-text-muted); margin-top: 0.4rem; }
        @media (max-width: 900px) { .stats-grid { grid-template-columns: repeat(3, 1fr); } }
        @media (max-width: 640px) { .stats-grid { grid-template-columns: repeat(2, 1fr); } .djc-controls { flex-direction: column; } }
      `}</style>
        </div>
    );
}
