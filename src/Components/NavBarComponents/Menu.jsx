import React, { useContext, useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { ContextAPI } from "../Pages/Context";

const injectStyles = () => {
  if (document.getElementById("menu-styles")) return;
  const style = document.createElement("style");
  style.id = "menu-styles";
  style.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500&family=Bebas+Neue&display=swap');

    :root {
      --c-bg: rgba(8, 8, 12, 0.0);
      --c-surface: rgba(255,255,255,0.04);
      --c-surface-hover: rgba(255,255,255,0.07);
      --c-border: rgba(255,255,255,0.07);
      --c-border-hover: rgba(255,255,255,0.15);
      --c-text: rgba(255,255,255,0.5);
      --c-text-hover: rgba(255,255,255,0.92);
      --c-text-active: #ffffff;
      --c-accent: #e8d5a3;
      --c-accent-dim: rgba(232,213,163,0.15);
      --c-accent-glow: rgba(232,213,163,0.08);
      --c-danger: rgba(239,68,68,0.8);
      --c-danger-bg: rgba(239,68,68,0.08);
      --c-admin: #93c5fd;
      --c-admin-bg: rgba(59,130,246,0.08);
      --font-main: 'DM Sans', sans-serif;
    }

    .menu-root {
      font-family: var(--font-main);
      display: flex;
      align-items: center;
      gap: 2px;
    }

    /* ─── Entrance animation ─── */
    @keyframes menuIn {
      from { opacity: 0; transform: translateY(-6px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .menu-item {
      animation: menuIn 0.4s cubic-bezier(0.22,1,0.36,1) both;
    }
    .menu-item:nth-child(1) { animation-delay: 0.04s; }
    .menu-item:nth-child(2) { animation-delay: 0.08s; }
    .menu-item:nth-child(3) { animation-delay: 0.12s; }
    .menu-item:nth-child(4) { animation-delay: 0.16s; }
    .menu-item:nth-child(5) { animation-delay: 0.20s; }
    .menu-item:nth-child(6) { animation-delay: 0.24s; }

    /* ─── Base nav link ─── */
    .nav-link {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 7px 13px;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 400;
      letter-spacing: 0.02em;
      color: var(--c-text);
      background: transparent;
      border: 1px solid transparent;
      cursor: pointer;
      text-decoration: none;
      white-space: nowrap;
      transition: color 0.2s, background 0.2s, border-color 0.2s;
      font-family: var(--font-main);
    }
    .nav-link:hover {
      color: var(--c-text-hover);
      background: var(--c-surface-hover);
      border-color: var(--c-border);
    }
    .nav-link.active {
      color: var(--c-text-active);
      background: var(--c-surface);
      border-color: var(--c-border-hover);
    }
    .nav-link.active::after {
      content: '';
      position: absolute;
      bottom: 4px;
      left: 50%;
      transform: translateX(-50%);
      width: 14px;
      height: 1.5px;
      border-radius: 2px;
      background: var(--c-accent);
    }

    /* ─── Divider ─── */
    .menu-sep {
      width: 1px;
      height: 16px;
      background: var(--c-border);
      margin: 0 6px;
      flex-shrink: 0;
    }

    /* ─── Login ─── */
    .nav-login {
      color: rgba(255,255,255,0.55);
      border-color: var(--c-border);
    }
    .nav-login:hover {
      color: var(--c-text-hover);
      background: var(--c-surface-hover);
      border-color: var(--c-border-hover);
    }

    /* ─── Register ─── */
    .nav-register {
      color: #0a0a0a !important;
      background: var(--c-accent) !important;
      border-color: var(--c-accent) !important;
      font-weight: 500;
      letter-spacing: 0.03em;
    }
    .nav-register:hover {
      background: #f0deb4 !important;
      border-color: #f0deb4 !important;
      color: #0a0a0a !important;
    }

    /* ─── Profile pill ─── */
    .nav-profile {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 5px 13px 5px 5px;
      border-radius: 30px;
      border: 1px solid var(--c-border);
      background: var(--c-surface);
      color: var(--c-text);
      font-size: 13px;
      font-weight: 400;
      font-family: var(--font-main);
      cursor: pointer;
      text-decoration: none;
      transition: all 0.2s;
    }
    .nav-profile:hover {
      border-color: var(--c-border-hover);
      background: var(--c-surface-hover);
      color: var(--c-text-hover);
    }
    .nav-profile.active {
      border-color: rgba(232,213,163,0.3);
      background: var(--c-accent-glow);
      color: var(--c-text-active);
    }

    .nav-avatar {
      width: 26px; height: 26px;
      border-radius: 50%;
      object-fit: cover;
      border: 1px solid rgba(232,213,163,0.2);
      flex-shrink: 0;
    }
    .nav-avatar-fallback {
      width: 26px; height: 26px;
      border-radius: 50%;
      background: var(--c-accent-dim);
      border: 1px solid rgba(232,213,163,0.25);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 11px;
      font-weight: 500;
      color: var(--c-accent);
      flex-shrink: 0;
    }

    /* ─── Logout ─── */
    .nav-logout {
      color: rgba(239,68,68,0.6);
      border-color: transparent;
      background: transparent;
      font-family: var(--font-main);
    }
    .nav-logout:hover {
      color: var(--c-danger);
      background: var(--c-danger-bg);
      border-color: rgba(239,68,68,0.15);
    }

    /* ─── Admin ─── */
    .nav-admin {
      color: var(--c-admin);
      border-color: transparent;
      background: var(--c-admin-bg);
    }
    .nav-admin:hover {
      background: rgba(59,130,246,0.14);
      border-color: rgba(96,165,250,0.25);
      color: #bfdbfe;
    }
    .admin-dot {
      width: 5px; height: 5px;
      border-radius: 50%;
      background: #ef4444;
      box-shadow: 0 0 5px rgba(239,68,68,0.8);
      flex-shrink: 0;
      animation: pulseDot 2s ease-in-out infinite;
    }
    @keyframes pulseDot {
      0%,100% { opacity:1; transform: scale(1); }
      50% { opacity:0.5; transform: scale(0.75); }
    }

    /* ─── Skeleton ─── */
    @keyframes shimmer {
      0%   { background-position: -200px 0; }
      100% { background-position: 200px 0; }
    }
    .nav-skeleton {
      height: 30px;
      border-radius: 8px;
      background: linear-gradient(90deg,
        rgba(255,255,255,0.03) 25%,
        rgba(255,255,255,0.06) 50%,
        rgba(255,255,255,0.03) 75%);
      background-size: 400px 100%;
      animation: shimmer 1.6s ease infinite;
    }

    /* ─── Mobile ─── */
    @media (max-width: 640px) {
      .menu-root {
        flex-direction: column;
        align-items: stretch;
        gap: 4px;
        width: 100%;
      }
      .menu-sep { display: none; }
      .nav-link, .nav-login, .nav-register, .nav-logout, .nav-admin {
        width: 100%;
        padding: 11px 14px;
        font-size: 14px;
        justify-content: flex-start;
        border-radius: 10px;
      }
      .nav-profile { width: 100%; border-radius: 12px; padding: 9px 14px; }
      .nav-link:hover, .nav-profile:hover { transform: none; }
    }
  `;
  document.head.appendChild(style);
};

/* ── Icons (refined, 14px) ── */
const HomeIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z"/>
    <polyline points="9 21 9 12 15 12 15 21"/>
  </svg>
);
const LoginIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
    <polyline points="10 17 15 12 10 7"/>
    <line x1="15" y1="12" x2="3" y2="12"/>
  </svg>
);
const RegisterIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <line x1="19" y1="8" x2="19" y2="14"/>
    <line x1="22" y1="11" x2="16" y2="11"/>
  </svg>
);
const LogoutIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
    <polyline points="16 17 21 12 16 7"/>
    <line x1="21" y1="12" x2="9" y2="12"/>
  </svg>
);
const AdminIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);

const Menu = ({ onNavigate }) => {
  const { authUserData, handleLogOut, authProfileData } = useContext(ContextAPI);
  const location = useLocation();
  const [imgError, setImgError] = useState(false);

  useEffect(() => { injectStyles(); }, []);

  useEffect(() => {
    if (onNavigate) onNavigate();
  }, [location.pathname, onNavigate]);

  const logout = () => {
    handleLogOut();
    if (onNavigate) onNavigate();
  };

  const displayName = authUserData?.displayName || authProfileData?.name || "User";
  const photoURL    = authProfileData?.photoURL || authUserData?.photoURL;
  const initials    = displayName.charAt(0).toUpperCase();

  if (authUserData === undefined) {
    return (
      <nav className="menu-root" style={{ gap: 8 }}>
        <div className="nav-skeleton" style={{ width: 56 }} />
        <div className="nav-skeleton" style={{ width: 64 }} />
        <div className="nav-skeleton" style={{ width: 88 }} />
      </nav>
    );
  }

  return (
    <nav className="menu-root" aria-label="Main navigation">
      <div className="menu-item">
        <NavLink
          to="/"
          end
          className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
        >
          <HomeIcon />
          Home
        </NavLink>
      </div>

      {authProfileData?.isAdmin && (
        <>
          <div className="menu-sep menu-item" />
          <div className="menu-item">
            <NavLink
              to="/addAlbum"
              className={({ isActive }) => `nav-link nav-admin${isActive ? " active" : ""}`}
            >
              <AdminIcon />
              Admin
              <span className="admin-dot" />
            </NavLink>
          </div>
        </>
      )}

      <div className="menu-sep menu-item" />

      {authUserData ? (
        <>
          <div className="menu-item">
            <NavLink
              to="/profile"
              className={({ isActive }) => `nav-profile${isActive ? " active" : ""}`}
            >
              {photoURL && !imgError ? (
                <img src={photoURL} alt={displayName} className="nav-avatar" onError={() => setImgError(true)} />
              ) : (
                <span className="nav-avatar-fallback">{initials}</span>
              )}
              {displayName}
            </NavLink>
          </div>
          <div className="menu-item">
            <button onClick={logout} className="nav-link nav-logout" aria-label="Logout">
              <LogoutIcon />
              Logout
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="menu-item">
            <NavLink to="/login" className="nav-link nav-login">
              <LoginIcon />
              Login
            </NavLink>
          </div>
          <div className="menu-item">
            <NavLink to="/register" className="nav-link nav-register">
              <RegisterIcon />
              Register
            </NavLink>
          </div>
        </>
      )}
    </nav>
  );
};

export default Menu;