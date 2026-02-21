'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/lib/AuthContext';
import Link from 'next/link';

interface Alert {
    id: string;
    keywords: string | null;
    category: string | null;
    jobType: string | null;
    minSalary: number | null;
    timezone: string | null;
    frequency: string;
    active: boolean;
}

export default function AlertsPage() {
    const { user } = useAuth();
    const [alerts, setAlerts] = useState<Alert[]>([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [keywords, setKeywords] = useState('');
    const [category, setCategory] = useState('');
    const [jobType, setJobType] = useState('');
    const [minSalary, setMinSalary] = useState('');
    const [timezone, setTimezone] = useState('');
    const [frequency, setFrequency] = useState('WEEKLY');

    const fetchAlerts = () => {
        fetch('/api/alerts')
            .then(res => res.json())
            .then(data => { setAlerts(data.alerts || []); setLoading(false); })
            .catch(() => setLoading(false));
    };

    useEffect(() => { if (user) fetchAlerts(); else setLoading(false); }, [user]);

    const createAlert = async () => {
        const res = await fetch('/api/alerts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ keywords: keywords || null, category: category || null, jobType: jobType || null, minSalary: minSalary || null, timezone: timezone || null, frequency }),
        });
        if (res.ok) { setShowForm(false); setKeywords(''); setCategory(''); setJobType(''); setMinSalary(''); setTimezone(''); fetchAlerts(); }
    };

    const toggleAlert = async (alertId: string, active: boolean) => {
        await fetch('/api/alerts', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ alertId, active: !active }) });
        fetchAlerts();
    };

    const deleteAlert = async (alertId: string) => {
        await fetch(`/api/alerts?id=${alertId}`, { method: 'DELETE' });
        fetchAlerts();
    };

    if (!user) return <div className="page-wrapper"><div className="container" style={{ textAlign: 'center' }}><h1 className="page-title">Job Alerts</h1><p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>Login to manage alerts</p><Link href="/login" className="btn btn-primary">Login</Link></div></div>;

    return (
        <div className="page-wrapper">
            <div className="container fade-in">
                <div className="page-header">
                    <h1 className="page-title">Job Alerts</h1>
                    <p className="page-subtitle">Get notified when new jobs match your criteria</p>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem' }}>
                    <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>{showForm ? 'Cancel' : '+ Create Alert'}</button>
                </div>

                {showForm && (
                    <div className="card alert-form fade-in" style={{ marginBottom: '1.5rem' }}>
                        <h3 style={{ marginBottom: '1rem' }}>New Job Alert</h3>
                        <div className="alert-form-grid">
                            <div className="form-group"><label className="form-label">Keywords</label><input className="form-input" value={keywords} onChange={e => setKeywords(e.target.value)} placeholder="e.g. React, Frontend" /></div>
                            <div className="form-group"><label className="form-label">Category</label>
                                <select className="form-select" value={category} onChange={e => setCategory(e.target.value)}>
                                    <option value="">Any</option>
                                    <option>Engineering</option><option>Design</option><option>Product</option><option>Marketing</option><option>Data & ML</option><option>DevRel</option>
                                </select>
                            </div>
                            <div className="form-group"><label className="form-label">Job Type</label>
                                <select className="form-select" value={jobType} onChange={e => setJobType(e.target.value)}><option value="">Any</option><option>Full-time</option><option>Part-time</option><option>Contract</option></select>
                            </div>
                            <div className="form-group"><label className="form-label">Min Salary</label><input className="form-input" type="number" value={minSalary} onChange={e => setMinSalary(e.target.value)} placeholder="e.g. 100000" /></div>
                            <div className="form-group"><label className="form-label">Timezone</label>
                                <select className="form-select" value={timezone} onChange={e => setTimezone(e.target.value)}><option value="">Any</option><option value="Any">Worldwide</option><option value="US">US</option><option value="EU">EU</option><option value="Americas">Americas</option></select>
                            </div>
                            <div className="form-group"><label className="form-label">Frequency</label>
                                <select className="form-select" value={frequency} onChange={e => setFrequency(e.target.value)}><option value="DAILY">Daily</option><option value="WEEKLY">Weekly</option><option value="MONTHLY">Monthly</option></select>
                            </div>
                        </div>
                        <button className="btn btn-primary" onClick={createAlert} style={{ marginTop: '1rem' }}>Create Alert</button>
                    </div>
                )}

                {loading ? (
                    <div className="skeleton" style={{ height: '200px' }} />
                ) : alerts.length === 0 ? (
                    <div className="empty-state card">

                        <div className="empty-state-title">No alerts yet</div>
                        <p style={{ color: 'var(--color-text-muted)' }}>Create your first alert to get notified about matching jobs</p>
                    </div>
                ) : (
                    <div className="alerts-list">
                        {alerts.map(alert => (
                            <div key={alert.id} className={`alert-card card ${!alert.active ? 'alert-inactive' : ''}`}>
                                <div className="alert-content">
                                    <div className="alert-criteria">
                                        {alert.keywords && <span className="badge badge-primary">{alert.keywords}</span>}
                                        {alert.category && <span className="badge badge-accent">{alert.category}</span>}
                                        {alert.jobType && <span className="badge">{alert.jobType}</span>}
                                        {alert.minSalary && <span className="badge">${alert.minSalary.toLocaleString()}+</span>}
                                        {alert.timezone && <span className="badge">{alert.timezone}</span>}
                                        {!alert.keywords && !alert.category && !alert.jobType && <span className="badge">All Jobs</span>}
                                    </div>
                                    <div className="alert-meta">
                                        <span className="badge">{alert.frequency.toLowerCase()}</span>
                                        <span className={`alert-status ${alert.active ? 'active' : 'inactive'}`}>{alert.active ? '● Active' : '○ Paused'}</span>
                                    </div>
                                </div>
                                <div className="alert-actions">
                                    <button className="btn btn-secondary btn-sm" onClick={() => toggleAlert(alert.id, alert.active)}>{alert.active ? 'Pause' : 'Resume'}</button>
                                    <button className="btn btn-sm" style={{ background: 'rgba(239,68,68,0.15)', color: '#ef4444' }} onClick={() => deleteAlert(alert.id)}>Delete</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <style jsx>{`
        .alert-form-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.75rem; }
        .alerts-list { display: flex; flex-direction: column; gap: 0.75rem; }
        .alert-card { display: flex; justify-content: space-between; align-items: center; gap: 1rem; }
        .alert-inactive { opacity: 0.5; }
        .alert-content { flex: 1; }
        .alert-criteria { display: flex; gap: 0.4rem; flex-wrap: wrap; margin-bottom: 0.5rem; }
        .alert-meta { display: flex; gap: 0.5rem; align-items: center; }
        .alert-status { font-size: 0.8rem; font-weight: 600; }
        .alert-status.active { color: var(--color-success); }
        .alert-status.inactive { color: var(--color-text-muted); }
        .alert-actions { display: flex; gap: 0.5rem; flex-shrink: 0; }
        @media (max-width: 640px) { .alert-form-grid { grid-template-columns: 1fr; } .alert-card { flex-direction: column; align-items: flex-start; } }
      `}</style>
        </div>
    );
}
