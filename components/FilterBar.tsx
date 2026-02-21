'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

interface FilterBarProps {
    initialSearch?: string;
    initialJobType?: string;
    initialLocation?: string;
}

export default function FilterBar({ initialSearch, initialJobType, initialLocation }: FilterBarProps) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [search, setSearch] = useState(initialSearch || '');
    const [jobType, setJobType] = useState(initialJobType || '');
    const [location, setLocation] = useState(initialLocation || '');

    const applyFilters = () => {
        const params = new URLSearchParams();
        if (search) params.set('search', search);
        if (jobType) params.set('jobType', jobType);
        if (location) params.set('location', location);
        const skills = searchParams.get('skills');
        if (skills) params.set('skills', skills);
        params.set('page', '1');
        router.push(`/jobs?${params.toString()}`);
    };

    const clearFilters = () => {
        setSearch('');
        setJobType('');
        setLocation('');
        router.push('/jobs');
    };

    return (
        <div className="filter-bar">
            <div className="filter-row">
                <div className="filter-input-wrap">
                    <input
                        type="text"
                        className="form-input"
                        placeholder="Search jobs..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && applyFilters()}
                    />
                </div>
                <select
                    className="form-select"
                    value={jobType}
                    onChange={(e) => setJobType(e.target.value)}
                >
                    <option value="">All Types</option>
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                </select>
                <select
                    className="form-select"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                >
                    <option value="">All Locations</option>
                    <option value="Worldwide">Worldwide</option>
                    <option value="US Only">US Only</option>
                    <option value="US/EU">US/EU</option>
                </select>
                <button className="btn btn-primary" onClick={applyFilters}>
                    Filter
                </button>
                <button className="btn btn-secondary" onClick={clearFilters}>
                    Clear
                </button>
            </div>

            <style jsx>{`
        .filter-bar {
          background: var(--color-bg-card);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: 1.25rem;
          margin-bottom: 1.5rem;
        }
        .filter-row {
          display: flex;
          gap: 0.75rem;
          align-items: center;
          flex-wrap: wrap;
        }
        .filter-input-wrap {
          flex: 1;
          min-width: 200px;
        }
        .filter-input-wrap .form-input {
          width: 100%;
        }
        .form-select {
          min-width: 140px;
        }
        @media (max-width: 768px) {
          .filter-row {
            flex-direction: column;
          }
          .filter-input-wrap,
          .form-select,
          .btn {
            width: 100%;
          }
        }
      `}</style>
        </div>
    );
}
