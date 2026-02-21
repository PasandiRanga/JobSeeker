'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import JobCard from '@/components/JobCard';

interface Job {
    id: string;
    title: string;
    company: string;
    location: string;
    jobType: string;
    skills: string[];
    salary: string | null;
    salaryMin: number | null;
    salaryMax: number | null;
    experienceLevel: string;
    category: string | null;
    timezone: string | null;
    visaSponsorship: boolean;
    createdAt: string;
    companyRef: { id: string; name: string } | null;
}

function JobsContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [jobs, setJobs] = useState<Job[]>([]);
    const [total, setTotal] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [categories, setCategories] = useState<string[]>([]);
    const [showFilters, setShowFilters] = useState(true);

    // Read filters from URL
    const search = searchParams.get('search') || '';
    const jobType = searchParams.get('jobType') || '';
    const experienceLevel = searchParams.get('experienceLevel') || '';
    const category = searchParams.get('category') || '';
    const minSalary = searchParams.get('minSalary') || '';
    const timezone = searchParams.get('timezone') || '';
    const visa = searchParams.get('visa') || '';
    const sort = searchParams.get('sort') || 'newest';
    const page = parseInt(searchParams.get('page') || '1');

    // Local filter state
    const [localSearch, setLocalSearch] = useState(search);
    const [localJobType, setLocalJobType] = useState(jobType);
    const [localExp, setLocalExp] = useState(experienceLevel);
    const [localCategory, setLocalCategory] = useState(category);
    const [localMinSalary, setLocalMinSalary] = useState(minSalary);
    const [localTimezone, setLocalTimezone] = useState(timezone);
    const [localVisa, setLocalVisa] = useState(visa);
    const [localSort, setLocalSort] = useState(sort);

    useEffect(() => {
        setLoading(true);
        const params = new URLSearchParams();
        if (search) params.set('search', search);
        if (jobType) params.set('jobType', jobType);
        if (experienceLevel) params.set('experienceLevel', experienceLevel);
        if (category) params.set('category', category);
        if (minSalary) params.set('minSalary', minSalary);
        if (timezone) params.set('timezone', timezone);
        if (visa) params.set('visa', visa);
        if (sort) params.set('sort', sort);
        params.set('page', page.toString());

        fetch(`/api/jobs?${params.toString()}`)
            .then(res => res.json())
            .then(data => {
                setJobs(data.jobs || []);
                setTotal(data.total || 0);
                setTotalPages(data.totalPages || 0);
                setCurrentPage(data.page || 1);
                setCategories(data.filters?.categories || []);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [search, jobType, experienceLevel, category, minSalary, timezone, visa, sort, page]);

    const applyFilters = () => {
        const params = new URLSearchParams();
        if (localSearch) params.set('search', localSearch);
        if (localJobType) params.set('jobType', localJobType);
        if (localExp) params.set('experienceLevel', localExp);
        if (localCategory) params.set('category', localCategory);
        if (localMinSalary) params.set('minSalary', localMinSalary);
        if (localTimezone) params.set('timezone', localTimezone);
        if (localVisa) params.set('visa', localVisa);
        if (localSort) params.set('sort', localSort);
        params.set('page', '1');
        router.push(`/jobs?${params.toString()}`);
    };

    const clearFilters = () => {
        setLocalSearch(''); setLocalJobType(''); setLocalExp(''); setLocalCategory('');
        setLocalMinSalary(''); setLocalTimezone(''); setLocalVisa(''); setLocalSort('newest');
        router.push('/jobs');
    };

    const goToPage = (p: number) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set('page', p.toString());
        router.push(`/jobs?${params.toString()}`);
    };

    // Active filters display
    const activeFilters = [
        search && `"${search}"`,
        jobType && `Type: ${jobType}`,
        experienceLevel && `Exp: ${experienceLevel}`,
        category && `Category: ${category}`,
        minSalary && `Min $${parseInt(minSalary).toLocaleString()}`,
        timezone && `TZ: ${timezone}`,
        visa === 'true' && 'Visa Sponsorship',
    ].filter(Boolean);

    return (
        <div className="jobs-layout">
            {/* Sidebar Filters */}
            <aside className={`filters-sidebar ${showFilters ? 'open' : ''}`}>
                <div className="filter-header">
                    <h3>Filters</h3>
                    <button className="btn btn-sm btn-secondary" onClick={clearFilters}>Clear All</button>
                </div>

                <div className="filter-section">
                    <label className="form-label">Search</label>
                    <input type="text" className="form-input" placeholder="Job title, company..." value={localSearch} onChange={e => setLocalSearch(e.target.value)} onKeyDown={e => e.key === 'Enter' && applyFilters()} />
                </div>

                <div className="filter-section">
                    <label className="form-label">Job Type</label>
                    <select className="form-select" value={localJobType} onChange={e => setLocalJobType(e.target.value)}>
                        <option value="">All Types</option>
                        <option value="Full-time">Full-time</option>
                        <option value="Part-time">Part-time</option>
                        <option value="Contract">Contract</option>
                    </select>
                </div>

                <div className="filter-section">
                    <label className="form-label">Experience Level</label>
                    <div className="checkbox-group">
                        {['ENTRY', 'MID', 'SENIOR', 'LEAD', 'EXECUTIVE'].map(level => (
                            <label key={level} className="checkbox-label">
                                <input type="radio" name="exp" value={level} checked={localExp === level} onChange={e => setLocalExp(e.target.value)} />
                                <span>{level.charAt(0) + level.slice(1).toLowerCase()}</span>
                            </label>
                        ))}
                        <label className="checkbox-label">
                            <input type="radio" name="exp" value="" checked={localExp === ''} onChange={() => setLocalExp('')} />
                            <span>All Levels</span>
                        </label>
                    </div>
                </div>

                <div className="filter-section">
                    <label className="form-label">Category</label>
                    <select className="form-select" value={localCategory} onChange={e => setLocalCategory(e.target.value)}>
                        <option value="">All Categories</option>
                        {categories.map(c => <option key={c} value={c!}>{c}</option>)}
                    </select>
                </div>

                <div className="filter-section">
                    <label className="form-label">Min Salary</label>
                    <input type="range" min="0" max="300000" step="10000" value={localMinSalary || '0'} onChange={e => setLocalMinSalary(e.target.value === '0' ? '' : e.target.value)} className="salary-slider" />
                    <span className="salary-label">{localMinSalary ? `$${parseInt(localMinSalary).toLocaleString()}+` : 'Any'}</span>
                </div>

                <div className="filter-section">
                    <label className="form-label">Timezone</label>
                    <select className="form-select" value={localTimezone} onChange={e => setLocalTimezone(e.target.value)}>
                        <option value="">Any Timezone</option>
                        <option value="Any">Worldwide</option>
                        <option value="US">US Timezones</option>
                        <option value="EU">EU Timezones</option>
                        <option value="Americas">Americas</option>
                    </select>
                </div>

                <div className="filter-section">
                    <label className="checkbox-label">
                        <input type="checkbox" checked={localVisa === 'true'} onChange={e => setLocalVisa(e.target.checked ? 'true' : '')} />
                        <span>Visa Sponsorship</span>
                    </label>
                </div>

                <button className="btn btn-primary" style={{ width: '100%' }} onClick={applyFilters}>
                    Apply Filters
                </button>
            </aside>

            {/* Main Content */}
            <div className="jobs-content">
                <div className="jobs-toolbar">
                    <button className="btn btn-secondary btn-sm mobile-filter-btn" onClick={() => setShowFilters(!showFilters)}>
                        Filters
                    </button>
                    <span className="jobs-count">{loading ? '...' : `${total} jobs found`}</span>
                    <select className="form-select sort-select" value={localSort} onChange={e => { setLocalSort(e.target.value); const p = new URLSearchParams(searchParams.toString()); p.set('sort', e.target.value); p.set('page', '1'); router.push(`/jobs?${p.toString()}`); }}>
                        <option value="newest">Newest First</option>
                        <option value="salary_high">Highest Salary</option>
                        <option value="salary_low">Lowest Salary</option>
                    </select>
                </div>

                {activeFilters.length > 0 && (
                    <div className="active-filters">
                        {activeFilters.map((f, i) => (
                            <span key={i} className="filter-chip badge badge-primary">{f}</span>
                        ))}
                        <button className="clear-link" onClick={clearFilters}>Clear all</button>
                    </div>
                )}

                {loading ? (
                    <div className="jobs-grid">
                        {[...Array(6)].map((_, i) => <div key={i} className="skeleton" style={{ height: '200px' }} />)}
                    </div>
                ) : jobs.length === 0 ? (
                    <div className="empty-state">

                        <div className="empty-state-title">No jobs match your filters</div>
                        <p>Try adjusting your search criteria</p>
                    </div>
                ) : (
                    <div className="jobs-grid">
                        {jobs.map(job => <JobCard key={job.id} job={job} />)}
                    </div>
                )}

                {totalPages > 1 && (
                    <div className="pagination">
                        <button className="pagination-btn" onClick={() => goToPage(currentPage - 1)} disabled={currentPage <= 1}>← Prev</button>
                        {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                            const p = currentPage <= 3 ? i + 1 : currentPage + i - 2;
                            if (p < 1 || p > totalPages) return null;
                            return <button key={p} className={`pagination-btn ${p === currentPage ? 'active' : ''}`} onClick={() => goToPage(p)}>{p}</button>;
                        })}
                        <button className="pagination-btn" onClick={() => goToPage(currentPage + 1)} disabled={currentPage >= totalPages}>Next →</button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default function JobsPage() {
    return (
        <div className="page-wrapper">
            <div className="container">
                <div className="page-header">
                    <h1 className="page-title">Remote Jobs</h1>
                    <p className="page-subtitle">Browse curated remote opportunities from top companies</p>
                </div>
                <Suspense fallback={<div className="loading-spinner" />}>
                    <JobsContent />
                </Suspense>
            </div>

            <style jsx global>{`
        .jobs-layout {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 1.5rem;
          align-items: start;
        }
        .filters-sidebar {
          background: var(--color-bg-card);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: 1.25rem;
          position: sticky;
          top: 85px;
        }
        .filter-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
          padding-bottom: 0.75rem;
          border-bottom: 1px solid var(--color-border);
        }
        .filter-header h3 { font-size: 1rem; font-weight: 700; }
        .filter-section {
          margin-bottom: 1rem;
        }
        .filter-section .form-input,
        .filter-section .form-select {
          width: 100%;
          font-size: 0.85rem;
          padding: 0.5rem 0.75rem;
        }
        .filter-section .form-label { margin-bottom: 0.35rem; }
        .checkbox-group {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }
        .checkbox-label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
          color: var(--color-text-secondary);
          cursor: pointer;
        }
        .checkbox-label input { accent-color: var(--color-primary); }
        .salary-slider {
          width: 100%;
          accent-color: var(--color-primary);
          margin: 0.25rem 0;
        }
        .salary-label {
          font-size: 0.8rem;
          color: var(--color-primary-light);
          font-weight: 600;
        }
        .jobs-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1rem;
          gap: 1rem;
        }
        .jobs-count { font-size: 0.9rem; color: var(--color-text-secondary); }
        .sort-select { font-size: 0.8rem; padding: 0.4rem 0.6rem; min-width: 150px; }
        .jobs-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
        }
        .active-filters {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
          margin-bottom: 1rem;
          align-items: center;
        }
        .filter-chip { font-size: 0.75rem; }
        .clear-link {
          background: none;
          border: none;
          color: var(--color-text-muted);
          cursor: pointer;
          font-size: 0.8rem;
          font-family: var(--font-sans);
          text-decoration: underline;
        }
        .mobile-filter-btn { display: none; }
        @media (max-width: 900px) {
          .jobs-layout { grid-template-columns: 1fr; }
          .filters-sidebar { display: none; position: fixed; top: 70px; left: 0; right: 0; z-index: 90; border-radius: 0; max-height: 80vh; overflow-y: auto; }
          .filters-sidebar.open { display: block; }
          .mobile-filter-btn { display: inline-flex; }
          .jobs-grid { grid-template-columns: 1fr; }
        }
      `}</style>
        </div>
    );
}
