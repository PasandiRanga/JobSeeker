'use client';

import Link from 'next/link';
import { useAuth } from '@/lib/AuthContext';
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function LoginForm() {
    const { login } = useAuth();
    const router = useRouter();
    const searchParams = useSearchParams();
    const redirect = searchParams.get('redirect') || '/dashboard';
    const [form, setForm] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await login(form.email, form.password);
            router.push(redirect);
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-card card fade-in">
            <h1 className="auth-title">Welcome Back</h1>
            <p className="auth-subtitle">Log in to your JobSeeker account</p>

            {error && <div className="alert alert-error">{error}</div>}

            <form onSubmit={handleSubmit}>
                <div className="form-group" style={{ marginBottom: '1rem' }}>
                    <label className="form-label">Email</label>
                    <input
                        type="email"
                        className="form-input"
                        placeholder="john@example.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                    />
                </div>
                <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                    <label className="form-label">Password</label>
                    <input
                        type="password"
                        className="form-input"
                        placeholder="Enter your password"
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                        required
                    />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                    {loading ? <span className="loading-spinner" /> : 'Log In'}
                </button>
            </form>

            <p className="auth-footer">
                Don&apos;t have an account? <Link href="/signup">Sign up</Link>
            </p>
        </div>
    );
}

export default function LoginPage() {
    return (
        <div className="auth-page">
            <Suspense fallback={<div className="loading-spinner" />}>
                <LoginForm />
            </Suspense>

            <style jsx>{`
        .auth-page {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: calc(100vh - 70px);
          padding: 2rem;
        }
        :global(.auth-card) {
          width: 100%;
          max-width: 440px;
        }
        :global(.auth-title) {
          font-size: 1.8rem;
          font-weight: 800;
          margin-bottom: 0.3rem;
        }
        :global(.auth-subtitle) {
          color: var(--color-text-secondary);
          font-size: 0.9rem;
          margin-bottom: 1.5rem;
        }
        :global(.auth-footer) {
          text-align: center;
          margin-top: 1.5rem;
          color: var(--color-text-secondary);
          font-size: 0.9rem;
        }
      `}</style>
        </div>
    );
}
