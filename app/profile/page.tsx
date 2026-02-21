'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/lib/AuthContext';
import Link from 'next/link';

interface Profile {
    id: string;
    name: string;
    email: string;
    headline: string | null;
    bio: string | null;
    skills: string[];
    location: string | null;
    timezone: string | null;
    profile: { experience: unknown; education: unknown; links: unknown } | null;
}

export default function ProfilePage() {
    const { user } = useAuth();
    const [profile, setProfile] = useState<Profile | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const [name, setName] = useState('');
    const [headline, setHeadline] = useState('');
    const [bio, setBio] = useState('');
    const [skills, setSkills] = useState('');
    const [location, setLocation] = useState('');
    const [timezone, setTimezone] = useState('');

    useEffect(() => {
        if (!user) { setLoading(false); return; }
        fetch('/api/user/profile')
            .then(res => res.json())
            .then(data => {
                if (data.profile) {
                    setProfile(data.profile);
                    setName(data.profile.name || '');
                    setHeadline(data.profile.headline || '');
                    setBio(data.profile.bio || '');
                    setSkills(data.profile.skills?.join(', ') || '');
                    setLocation(data.profile.location || '');
                    setTimezone(data.profile.timezone || '');
                }
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [user]);

    const saveProfile = async () => {
        setSaving(true);
        setSaved(false);
        const res = await fetch('/api/user/profile', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, headline, bio, skills: skills.split(',').map(s => s.trim()).filter(Boolean), location, timezone }),
        });
        if (res.ok) setSaved(true);
        setSaving(false);
        setTimeout(() => setSaved(false), 3000);
    };

    if (!user) return <div className="page-wrapper"><div className="container" style={{ textAlign: 'center' }}><h1 className="page-title">Profile</h1><p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>Login to manage your profile</p><Link href="/login" className="btn btn-primary">Login</Link></div></div>;

    return (
        <div className="page-wrapper">
            <div className="container fade-in" style={{ maxWidth: '700px' }}>
                <h1 className="page-title">Your Profile</h1>
                <p className="page-subtitle">Keep your profile updated — it powers AI resume and cover letter generation</p>

                {loading ? <div className="skeleton" style={{ height: '400px' }} /> : (
                    <div className="card profile-form">
                        <div className="form-grid">
                            <div className="form-group">
                                <label className="form-label">Full Name</label>
                                <input className="form-input" value={name} onChange={e => setName(e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Email</label>
                                <input className="form-input" value={profile?.email || ''} disabled style={{ opacity: 0.6 }} />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Headline</label>
                            <input className="form-input" value={headline} onChange={e => setHeadline(e.target.value)} placeholder="e.g. Senior Frontend Engineer" />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Bio</label>
                            <textarea className="form-textarea" rows={3} value={bio} onChange={e => setBio(e.target.value)} placeholder="Tell companies about yourself..." />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Skills (comma-separated)</label>
                            <input className="form-input" value={skills} onChange={e => setSkills(e.target.value)} placeholder="React, TypeScript, Node.js, CSS" />
                            {skills && (
                                <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                                    {skills.split(',').map(s => s.trim()).filter(Boolean).map(s => <span key={s} className="badge badge-accent">{s}</span>)}
                                </div>
                            )}
                        </div>

                        <div className="form-grid">
                            <div className="form-group">
                                <label className="form-label">Location</label>
                                <input className="form-input" value={location} onChange={e => setLocation(e.target.value)} placeholder="e.g. San Francisco, CA" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Timezone</label>
                                <select className="form-select" value={timezone} onChange={e => setTimezone(e.target.value)}>
                                    <option value="">Select timezone</option>
                                    <option value="UTC-8">UTC-8 (Pacific)</option>
                                    <option value="UTC-5">UTC-5 (Eastern)</option>
                                    <option value="UTC+0">UTC+0 (GMT)</option>
                                    <option value="UTC+1">UTC+1 (CET)</option>
                                    <option value="UTC+5:30">UTC+5:30 (IST)</option>
                                    <option value="UTC+8">UTC+8 (SGT/CST)</option>
                                    <option value="UTC+9">UTC+9 (JST)</option>
                                </select>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: '0.5rem' }}>
                            <button className="btn btn-primary" onClick={saveProfile} disabled={saving}>
                                {saving ? 'Saving...' : 'Save Profile'}
                            </button>
                            {saved && <span style={{ color: 'var(--color-success)', fontWeight: 600, fontSize: '0.9rem' }}>Profile saved!</span>}
                        </div>
                    </div>
                )}
            </div>

            <style jsx>{`
        .form-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.75rem; }
        .profile-form { display: flex; flex-direction: column; gap: 0.75rem; }
        @media (max-width: 640px) { .form-grid { grid-template-columns: 1fr; } }
      `}</style>
        </div>
    );
}
