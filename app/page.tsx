import Link from 'next/link';
import { prisma } from '@/lib/db';

const categoryIcons: Record<string, string> = {};

export default async function HomePage() {
  const [jobCount, companyCount, categories] = await Promise.all([
    prisma.job.count(),
    prisma.company.count(),
    prisma.job.findMany({ select: { category: true }, distinct: ['category'], where: { category: { not: null } } }),
  ]);

  const featuredCompanies = await prisma.company.findMany({
    take: 6,
    orderBy: { createdAt: 'asc' },
    include: { _count: { select: { jobs: true } } },
  });

  const features = [
    { title: 'AI Resume Builder', desc: 'Generate ATS-optimized resumes tailored to each job with GPT-4o.' },
    { title: 'Cover Letter AI', desc: 'Personalized cover letters in seconds. Each one unique to the role.' },
    { title: 'Smart Filters', desc: 'Filter by salary, timezone, visa sponsorship, experience level, and more.' },
    { title: 'Company Explorer', desc: 'Research companies — culture, tech stack, benefits, and open positions.' },
    { title: 'Application Tracker', desc: 'Track every application with notes, statuses, and interview dates.' },
    { title: 'Job Alerts', desc: 'Get notified when new jobs match your criteria. Never miss an opportunity.' },
  ];

  return (
    <div>
      {/* Hero */}
      <section style={{ padding: '5rem 0 3rem', textAlign: 'center', background: 'radial-gradient(ellipse at top, rgba(37,99,235,0.12) 0%, transparent 70%)' }}>
        <div className="container">
          <div style={{ display: 'inline-flex', padding: '0.4rem 1rem', borderRadius: 'var(--radius-full)', background: 'rgba(37,99,235,0.12)', border: '1px solid rgba(37,99,235,0.25)', fontSize: '0.85rem', color: 'var(--color-primary-light)', marginBottom: '1.5rem', fontWeight: 500 }}>
            {jobCount}+ Remote Jobs Available
          </div>
          <h1 style={{ fontSize: '3.5rem', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: '1.25rem' }}>
            Find Your Dream<br />
            <span style={{ background: 'linear-gradient(135deg, var(--color-primary-light), var(--color-accent), #22d3ee)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Remote Job</span>
          </h1>
          <p style={{ fontSize: '1.15rem', color: 'var(--color-text-secondary)', maxWidth: '520px', margin: '0 auto 2rem', lineHeight: 1.6 }}>
            Discover remote opportunities from {companyCount}+ top companies. AI-powered tools to help you land the perfect role.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/jobs" className="btn btn-primary" style={{ padding: '0.75rem 1.5rem', fontSize: '1rem' }}>Browse Jobs →</Link>
            <Link href="/companies" className="btn btn-secondary" style={{ padding: '0.75rem 1.5rem', fontSize: '1rem' }}>Explore Companies</Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: '1.5rem 0', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', flexWrap: 'wrap' }}>
            {[
              { num: jobCount, txt: 'Remote Jobs' },
              { num: companyCount, txt: 'Companies' },
              { num: categories.length, txt: 'Categories' },
              { num: '∞', txt: 'AI Tools' },
            ].map(s => (
              <div key={s.txt} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, background: 'linear-gradient(135deg, var(--color-primary-light), var(--color-accent))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{s.num}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{s.txt}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, textAlign: 'center', marginBottom: '1.5rem' }}>Browse by Category</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
            {categories.map(c => (
              <Link key={c.category} href={`/jobs?category=${encodeURIComponent(c.category!)}`} className="category-pill">
                {categoryIcons[c.category!] ? <span>{categoryIcons[c.category!]}</span> : null} {c.category}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Companies */}
      <section style={{ padding: '4rem 0', background: 'rgba(255,255,255,0.02)' }}>
        <div className="container">
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, textAlign: 'center', marginBottom: '0.5rem' }}>Featured Companies</h2>
          <p style={{ textAlign: 'center', color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>Top remote-first companies hiring now</p>
          <div className="featured-companies-grid">
            {featuredCompanies.map(company => (
              <Link key={company.id} href={`/companies/${company.id}`} className="featured-company-card card">
                <div style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-md)', background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '1.3rem', margin: '0 auto 0.6rem' }}>
                  {company.name.charAt(0)}
                </div>
                <div style={{ fontWeight: 700, fontSize: '1rem' }}>{company.name}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{company.industry}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-primary-light)', fontWeight: 600, marginTop: '0.25rem' }}>{company._count.jobs} open roles</div>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
            <Link href="/companies" className="btn btn-secondary">View All Companies →</Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, textAlign: 'center', marginBottom: '2rem' }}>Why JobSeeker?</h2>
          <div className="features-grid-home">
            {features.map(f => (
              <div key={f.title} className="feature-card-home card">
                <div style={{ fontSize: '2rem', marginBottom: '0.75rem', color: 'var(--color-primary-light)', fontWeight: 800 }}>{f.title.charAt(0)}</div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.35rem' }}>{f.title}</h3>
                <p style={{ fontSize: '0.83rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '4rem 0', textAlign: 'center', background: 'radial-gradient(ellipse at bottom, rgba(37,99,235,0.12) 0%, transparent 70%)' }}>
        <div className="container">
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.5rem' }}>Ready to land your dream remote job?</h2>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>Join thousands of professionals using AI-powered tools.</p>
          <Link href="/signup" className="btn btn-primary" style={{ padding: '0.75rem 1.5rem', fontSize: '1rem' }}>Get Started — Free</Link>
        </div>
      </section>
    </div>
  );
}
