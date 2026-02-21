'use client';

import Link from 'next/link';
import { useAuth } from '@/lib/AuthContext';
import { useState } from 'react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link href="/" className="navbar-brand">
          <span className="brand-icon">JS</span>
          <span className="brand-text">JobSeeker</span>
        </Link>

        <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <Link href="/jobs" className="nav-link" onClick={() => setMenuOpen(false)}>Jobs</Link>
          <Link href="/companies" className="nav-link" onClick={() => setMenuOpen(false)}>Companies</Link>
          <Link href="/post-job" className="nav-link" onClick={() => setMenuOpen(false)}>Post a Job</Link>
          <Link href="/tools" className="nav-link" onClick={() => setMenuOpen(false)}>AI Tools</Link>
          {user && <Link href="/alerts" className="nav-link" onClick={() => setMenuOpen(false)}>Alerts</Link>}
        </div>

        <div className="navbar-right">
          {user ? (
            <div className="user-menu-wrapper">
              <button className="user-menu-btn" onClick={() => setUserMenuOpen(!userMenuOpen)}>
                <div className="user-avatar">{user.name.charAt(0).toUpperCase()}</div>
                <span className="user-name">{user.name.split(' ')[0]}</span>
                <span className="chevron">▾</span>
              </button>
              {userMenuOpen && (
                <div className="user-dropdown" onClick={() => setUserMenuOpen(false)}>
                  <Link href="/dashboard" className="dropdown-item">Dashboard</Link>
                  <Link href="/dashboard/jobs" className="dropdown-item">My Jobs</Link>
                  <Link href="/profile" className="dropdown-item">Profile</Link>
                  <Link href="/alerts" className="dropdown-item">Alerts</Link>
                  <Link href="/tools" className="dropdown-item">AI Tools</Link>
                  <div className="dropdown-divider" />
                  <button className="dropdown-item logout" onClick={logout}>Logout</button>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-buttons">
              <Link href="/login" className="btn btn-secondary btn-sm">Login</Link>
              <Link href="/signup" className="btn btn-primary btn-sm">Sign Up</Link>
            </div>
          )}
          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? 'X' : '='}
          </button>
        </div>
      </div>

      <style jsx>{`
        .navbar {
          position: sticky; top: 0; z-index: 100;
          background: rgba(10,10,20,0.85);
          backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(255,255,255,0.06);
          padding: 0 1.5rem;
        }
        .navbar-inner {
          max-width: 1200px; margin: 0 auto;
          display: flex; align-items: center; justify-content: space-between;
          height: 64px;
        }
        .navbar-brand { display: flex; align-items: center; gap: 0.5rem; text-decoration: none; }
        .brand-icon { font-size: 1.4rem; color: var(--color-primary-light); }
        .brand-text { font-size: 1.15rem; font-weight: 800; background: linear-gradient(135deg, #fff, var(--color-primary-light)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .navbar-links { display: flex; gap: 0.25rem; }
        .nav-link { padding: 0.5rem 0.75rem; border-radius: var(--radius-md); text-decoration: none; font-size: 0.88rem; color: var(--color-text-secondary); font-weight: 500; transition: all 0.15s; }
        .nav-link:hover { color: var(--color-text); background: rgba(255,255,255,0.06); }
        .navbar-right { display: flex; align-items: center; gap: 0.75rem; }
        .auth-buttons { display: flex; gap: 0.5rem; }
        .hamburger { display: none; background: none; border: none; color: var(--color-text); font-size: 1.3rem; cursor: pointer; }
        .user-menu-wrapper { position: relative; }
        .user-menu-btn { display: flex; align-items: center; gap: 0.5rem; background: rgba(255,255,255,0.06); border: 1px solid var(--color-border); border-radius: var(--radius-full); padding: 0.3rem 0.75rem 0.3rem 0.3rem; cursor: pointer; color: var(--color-text); font-family: var(--font-sans); transition: all 0.15s; }
        .user-menu-btn:hover { border-color: var(--color-primary); }
        .user-avatar { width: 28px; height: 28px; border-radius: 50%; background: linear-gradient(135deg, var(--color-primary), var(--color-accent)); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.8rem; color: #fff; }
        .user-name { font-size: 0.85rem; font-weight: 500; }
        .chevron { font-size: 0.65rem; color: var(--color-text-muted); }
        .user-dropdown {
          position: absolute; right: 0; top: calc(100% + 8px);
          background: var(--color-bg-card);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: 0.35rem;
          min-width: 180px;
          box-shadow: 0 8px 30px rgba(0,0,0,0.3);
          animation: dropIn 0.15s ease;
        }
        @keyframes dropIn { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: translateY(0); } }
        .dropdown-item { display: block; width: 100%; padding: 0.5rem 0.75rem; border-radius: var(--radius-md); text-decoration: none; font-size: 0.85rem; color: var(--color-text-secondary); background: none; border: none; cursor: pointer; font-family: var(--font-sans); text-align: left; transition: all 0.1s; }
        .dropdown-item:hover { background: rgba(255,255,255,0.06); color: var(--color-text); }
        .dropdown-item.logout { color: #ef4444; }
        .dropdown-divider { height: 1px; background: var(--color-border); margin: 0.25rem 0; }
        @media (max-width: 768px) {
          .hamburger { display: block; }
          .navbar-links { display: none; position: absolute; top: 64px; left: 0; right: 0; background: var(--color-bg); border-bottom: 1px solid var(--color-border); flex-direction: column; padding: 0.5rem 1rem; }
          .navbar-links.open { display: flex; }
          .user-name { display: none; }
        }
      `}</style>
    </nav>
  );
}
