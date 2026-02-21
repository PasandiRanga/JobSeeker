'use client';

import Link from 'next/link';

interface JobCardProps {
  job: {
    id: string;
    title: string;
    company: string;
    location: string;
    jobType: string;
    skills: string[];
    salary?: string | null;
    experienceLevel?: string;
    timezone?: string | null;
    visaSponsorship?: boolean;
    createdAt: string;
    companyRef?: { id: string; name: string } | null;
  };
}

export default function JobCard({ job }: JobCardProps) {
  const timeAgo = (date: string) => {
    const days = Math.floor((Date.now() - new Date(date).getTime()) / 86400000);
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days}d ago`;
    if (days < 30) return `${Math.floor(days / 7)}w ago`;
    return `${Math.floor(days / 30)}mo ago`;
  };

  return (
    <Link href={`/jobs/${job.id}`} style={{ textDecoration: 'none' }}>
      <div className="job-card card">
        <div className="jc-top">
          <div className="jc-company-logo">{job.company.charAt(0)}</div>
          <div className="jc-header">
            <h3 className="jc-title">{job.title}</h3>
            <div className="jc-company-row">
              <span className="jc-company">{job.company}</span>
              <span className="jc-dot">•</span>
              <span className="jc-location">{job.location}</span>
            </div>
          </div>
        </div>

        <div className="jc-badges">
          <span className="badge badge-primary">{job.jobType}</span>
          {job.experienceLevel && <span className="badge">{job.experienceLevel}</span>}
          {job.visaSponsorship && <span className="badge" style={{ background: 'rgba(34,197,94,0.15)', color: '#22c55e' }}>Visa</span>}
        </div>

        {job.salary && <div className="jc-salary">{job.salary}</div>}

        <div className="jc-skills">
          {job.skills.slice(0, 4).map(s => <span key={s} className="badge badge-accent">{s}</span>)}
          {job.skills.length > 4 && <span className="badge">+{job.skills.length - 4}</span>}
        </div>

        <div className="jc-footer">
          {job.timezone && <span className="jc-tz">{job.timezone}</span>}
          <span className="jc-time">{timeAgo(job.createdAt)}</span>
        </div>
      </div>

      <style jsx>{`
        .job-card { cursor: pointer; display: flex; flex-direction: column; gap: 0.55rem; height: 100%; }
        .jc-top { display: flex; align-items: flex-start; gap: 0.65rem; }
        .jc-company-logo { width: 40px; height: 40px; border-radius: var(--radius-md); background: linear-gradient(135deg, var(--color-primary), var(--color-accent)); color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 1.05rem; flex-shrink: 0; }
        .jc-header { min-width: 0; }
        .jc-title { font-size: 0.95rem; font-weight: 700; color: var(--color-text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .jc-company-row { font-size: 0.8rem; color: var(--color-text-muted); display: flex; align-items: center; gap: 0.35rem; }
        .jc-company { color: var(--color-text-secondary); font-weight: 500; }
        .jc-dot { opacity: 0.4; }
        .jc-location { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .jc-badges { display: flex; gap: 0.35rem; flex-wrap: wrap; }
        .jc-salary { font-size: 0.9rem; font-weight: 700; color: var(--color-success); }
        .jc-skills { display: flex; gap: 0.3rem; flex-wrap: wrap; }
        .jc-footer { display: flex; justify-content: space-between; align-items: center; margin-top: auto; padding-top: 0.4rem; border-top: 1px solid var(--color-border); }
        .jc-tz { font-size: 0.75rem; color: var(--color-text-muted); }
        .jc-time { font-size: 0.75rem; color: var(--color-text-muted); }
      `}</style>
    </Link>
  );
}
