'use client';

import { useEffect, useState, use } from 'react';
import Link from 'next/link';

interface Company {
    id: string;
    name: string;
    description: string;
    mission: string | null;
    culture: string | null;
    website: string | null;
    size: string | null;
    founded: number | null;
    techStack: string[];
    benefits: string[];
    industry: string;
    headquarters: string | null;
    jobs: Array<{
        id: string;
        title: string;
        jobType: string;
        salary: string | null;
        experienceLevel: string;
        location: string;
    }>;
    _count: { jobs: number };
}

export default function CompanyDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const [company, setCompany] = useState<Company | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`/api/companies/${id}`)
            .then(res => res.json())
            .then(data => { setCompany(data.company); setLoading(false); })
            .catch(() => setLoading(false));
    }, [id]);

    if (loading) return <div className="page-wrapper"><div className="container"><div className="skeleton" style={{ height: '500px' }} /></div></div>;
    if (!company) return <div className="page-wrapper"><div className="container"><div className="empty-state"><div className="empty-state-title">Company not found</div></div></div></div>;

    return (
        <div className="page-wrapper">
            <div className="container fade-in">
                <Link href="/companies" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: 'var(--color-text-secondary)', fontSize: '0.9rem', textDecoration: 'none' }}>
                    ← Back to Companies
                </Link>

                <div className="company-profile">
                    <div className="profile-header card">
                        <div className="profile-top">
                            <div className="profile-logo">{company.name.charAt(0)}</div>
                            <div>
                                <h1 className="profile-name">{company.name}</h1>
                                <div className="profile-badges">
                                    <span className="badge badge-primary">{company.industry}</span>
                                    {company.size && <span className="badge">{company.size}</span>}
                                    {company.founded && <span className="badge">Founded {company.founded}</span>}
                                    {company.headquarters && <span className="badge">{company.headquarters}</span>}
                                </div>
                            </div>
                            {company.website && (
                                <a href={company.website} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm" style={{ marginLeft: 'auto' }}>
                                    Website
                                </a>
                            )}
                        </div>
                        <p className="profile-desc">{company.description}</p>
                    </div>

                    <div className="profile-grid">
                        {company.mission && (
                            <div className="profile-section card">
                                <h2>Mission</h2>
                                <p>{company.mission}</p>
                            </div>
                        )}
                        {company.culture && (
                            <div className="profile-section card">
                                <h2>Culture</h2>
                                <p>{company.culture}</p>
                            </div>
                        )}
                    </div>

                    {company.techStack.length > 0 && (
                        <div className="profile-section card">
                            <h2>Tech Stack</h2>
                            <div className="tags">{company.techStack.map(t => <span key={t} className="badge badge-accent">{t}</span>)}</div>
                        </div>
                    )}

                    {company.benefits.length > 0 && (
                        <div className="profile-section card">
                            <h2>Benefits & Perks</h2>
                            <div className="benefits-grid">
                                {company.benefits.map(b => (
                                    <div key={b} className="benefit-item">
                                        <span className="benefit-check">•</span> {b}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="profile-section">
                        <h2 style={{ marginBottom: '1rem' }}>Open Positions ({company._count.jobs})</h2>
                        {company.jobs.length === 0 ? (
                            <p style={{ color: 'var(--color-text-muted)' }}>No open positions at the moment.</p>
                        ) : (
                            <div className="positions-list">
                                {company.jobs.map(job => (
                                    <Link href={`/jobs/${job.id}`} key={job.id} style={{ textDecoration: 'none' }}>
                                        <div className="position-card card">
                                            <div className="position-info">
                                                <h3>{job.title}</h3>
                                                <div className="position-meta">
                                                    <span className="badge badge-primary">{job.jobType}</span>
                                                    <span className="badge">{job.experienceLevel}</span>
                                                    <span className="badge">{job.location}</span>
                                                    {job.salary && <span style={{ color: 'var(--color-success)', fontWeight: 600, fontSize: '0.85rem' }}>{job.salary}</span>}
                                                </div>
                                            </div>
                                            <span style={{ color: 'var(--color-primary-light)', fontSize: '0.85rem' }}>View →</span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <style jsx>{`
        .profile-header { margin-bottom: 1.5rem; }
        .profile-header:hover { transform: none; }
        .profile-top {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.25rem;
          flex-wrap: wrap;
        }
        .profile-logo {
          width: 64px;
          height: 64px;
          border-radius: var(--radius-lg);
          background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 1.6rem;
          flex-shrink: 0;
        }
        .profile-name { font-size: 1.8rem; font-weight: 800; }
        .profile-badges { display: flex; gap: 0.5rem; flex-wrap: wrap; margin-top: 0.25rem; }
        .profile-desc { color: var(--color-text-secondary); line-height: 1.7; font-size: 0.95rem; }
        .profile-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.25rem;
          margin-bottom: 1.5rem;
        }
        .profile-section { margin-bottom: 1.5rem; }
        .profile-section:hover { transform: none; }
        .profile-section h2 { font-size: 1.1rem; font-weight: 700; margin-bottom: 0.75rem; }
        .profile-section p { color: var(--color-text-secondary); line-height: 1.7; font-size: 0.9rem; }
        .tags { display: flex; gap: 0.5rem; flex-wrap: wrap; }
        .benefits-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.5rem; }
        .benefit-item { font-size: 0.9rem; color: var(--color-text-secondary); display: flex; align-items: center; gap: 0.5rem; }
        .benefit-check { color: var(--color-success); font-weight: 700; }
        .positions-list { display: flex; flex-direction: column; gap: 0.75rem; }
        .position-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 1.25rem;
          cursor: pointer;
        }
        .position-info h3 { font-size: 1rem; font-weight: 600; margin-bottom: 0.35rem; color: var(--color-text); }
        .position-meta { display: flex; gap: 0.5rem; flex-wrap: wrap; align-items: center; }
        @media (max-width: 768px) {
          .profile-grid { grid-template-columns: 1fr; }
          .benefits-grid { grid-template-columns: 1fr; }
          .profile-top { flex-direction: column; align-items: flex-start; }
        }
      `}</style>
        </div>
    );
}
