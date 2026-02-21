'use client';

import Link from 'next/link';

export default function ToolsPage() {
  const tools = [
    {
      icon: '',
      title: 'AI Resume Builder',
      desc: 'Generate a tailored, ATS-optimized resume for any job. Our AI analyzes the job description and highlights your most relevant skills.',
      href: '/tools/resume-builder',
      gradient: 'linear-gradient(135deg, rgba(37,99,235,0.15), rgba(59,130,246,0.15))',
      borderColor: 'rgba(37,99,235,0.3)',
    },
    {
      icon: '',
      title: 'Cover Letter Generator',
      desc: 'Create personalized cover letters that show genuine enthusiasm for the company and role. Stand out from generic applications.',
      href: '/tools/cover-letter',
      gradient: 'linear-gradient(135deg, rgba(34,197,94,0.15), rgba(16,185,129,0.15))',
      borderColor: 'rgba(34,197,94,0.3)',
    },
  ];

  return (
    <div className="page-wrapper">
      <div className="container fade-in">
        <div className="page-header" style={{ textAlign: 'center' }}>
          <h1 className="page-title">AI-Powered Tools</h1>
          <p className="page-subtitle">Supercharge your job search with AI — generate tailored resumes and cover letters in seconds</p>
        </div>

        <div className="tools-grid">
          {tools.map(tool => (
            <Link href={tool.href} key={tool.title} style={{ textDecoration: 'none' }}>
              <div className="tool-card card" style={{ background: tool.gradient, borderColor: tool.borderColor }}>
                <div className="tool-icon">{tool.icon}</div>
                <h2>{tool.title}</h2>
                <p>{tool.desc}</p>
                <span className="tool-cta">Try it free →</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="tools-info card" style={{ textAlign: 'center', marginTop: '2rem' }}>
          <h3>Powered by OpenAI GPT-4o</h3>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            Our AI tools use the latest GPT-4o-mini model to generate high-quality, job-specific content.
            Each generation is uniquely tailored to the job description and your profile.
          </p>
        </div>
      </div>

      <style jsx>{`
        .tools-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
          max-width: 800px;
          margin: 0 auto;
        }
        .tool-card {
          cursor: pointer;
          text-align: center;
          padding: 2rem 1.5rem;
          border: 1px solid;
        }
        .tool-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }
        .tool-card h2 {
          font-size: 1.2rem;
          font-weight: 700;
          margin-bottom: 0.75rem;
        }
        .tool-card p {
          font-size: 0.85rem;
          color: var(--color-text-secondary);
          line-height: 1.6;
          margin-bottom: 1rem;
        }
        .tool-cta {
          color: var(--color-primary-light);
          font-weight: 600;
          font-size: 0.9rem;
        }
        .tools-info { max-width: 600px; margin-left: auto; margin-right: auto; }
        .tools-info h3 { font-size: 1rem; margin-bottom: 0.5rem; }
        @media (max-width: 640px) { .tools-grid { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  );
}
