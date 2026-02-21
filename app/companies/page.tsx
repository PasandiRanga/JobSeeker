'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Company {
  id: string;
  name: string;
  description: string;
  industry: string;
  size: string | null;
  headquarters: string | null;
  techStack: string[];
  _count: { jobs: number };
}

export default function CompaniesPage() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [industry, setIndustry] = useState('');

  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (industry) params.set('industry', industry);

    fetch(`/api/companies?${params.toString()}`)
      .then(res => res.json())
      .then(data => { setCompanies(data.companies || []); setTotal(data.total || 0); setLoading(false); })
      .catch(() => setLoading(false));
  }, [search, industry]);

  const industries = ['Developer Tools', 'Fintech', 'Productivity', 'Design Tools', 'E-Commerce', 'Automation', 'Media & Publishing', 'Social Media', 'Analytics', 'Communication'];

  return (
    <div className="page-wrapper">
      <div className="container fade-in">
        <div className="page-header">
          <h1 className="page-title">Company Explorer</h1>
          <p className="page-subtitle">Discover remote-first companies, their culture, tech stack, and open positions</p>
        </div>

        <div className="company-filters">
          <input
            type="text"
            className="form-input"
            placeholder="Search companies..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ flex: 1 }}
          />
          <select className="form-select" value={industry} onChange={e => setIndustry(e.target.value)}>
            <option value="">All Industries</option>
            {industries.map(i => <option key={i} value={i}>{i}</option>)}
          </select>
          <span className="company-count">{total} companies</span>
        </div>

        {loading ? (
          <div className="companies-grid">
            {[...Array(6)].map((_, i) => <div key={i} className="skeleton" style={{ height: '240px' }} />)}
          </div>
        ) : companies.length === 0 ? (
          <div className="empty-state">

            <div className="empty-state-title">No companies found</div>
          </div>
        ) : (
          <div className="companies-grid">
            {companies.map(company => (
              <Link href={`/companies/${company.id}`} key={company.id} style={{ textDecoration: 'none' }}>
                <div className="company-card card">
                  <div className="company-card-header">
                    <div className="company-logo">{company.name.charAt(0)}</div>
                    <div>
                      <h3 className="company-name">{company.name}</h3>
                      <span className="badge badge-primary">{company.industry}</span>
                    </div>
                  </div>
                  <p className="company-desc">{company.description.substring(0, 120)}...</p>
                  <div className="company-meta">
                    {company.size && <span className="badge">{company.size}</span>}
                    {company.headquarters && <span className="badge">{company.headquarters}</span>}
                  </div>
                  <div className="company-tech">
                    {company.techStack.slice(0, 4).map(t => <span key={t} className="badge badge-accent">{t}</span>)}
                    {company.techStack.length > 4 && <span className="badge">+{company.techStack.length - 4}</span>}
                  </div>
                  <div className="company-jobs-count">
                    <span className="jobs-count-num">{company._count.jobs}</span> open positions
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      <style jsx>{`
        .company-filters {
          display: flex;
          gap: 0.75rem;
          align-items: center;
          margin-bottom: 2rem;
          flex-wrap: wrap;
        }
        .company-count {
          font-size: 0.85rem;
          color: var(--color-text-muted);
          white-space: nowrap;
        }
        .companies-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.25rem;
        }
        .company-card {
          cursor: pointer;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .company-card-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .company-logo {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-md);
          background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 1.3rem;
          flex-shrink: 0;
        }
        .company-name {
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--color-text);
        }
        .company-desc {
          font-size: 0.85rem;
          color: var(--color-text-secondary);
          line-height: 1.6;
        }
        .company-meta, .company-tech {
          display: flex;
          gap: 0.4rem;
          flex-wrap: wrap;
        }
        .company-jobs-count {
          font-size: 0.8rem;
          color: var(--color-text-muted);
          margin-top: auto;
          padding-top: 0.5rem;
          border-top: 1px solid var(--color-border);
        }
        .jobs-count-num {
          color: var(--color-primary-light);
          font-weight: 700;
        }
        @media (max-width: 1024px) { .companies-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 640px) { .companies-grid { grid-template-columns: 1fr; } .company-filters { flex-direction: column; } }
      `}</style>
    </div>
  );
}
