import React, { useEffect, useRef, useState } from 'react';
import Logo from './Logo';
import Menu from './Menu';

const injectStyles = () => {
  if (document.getElementById('navbar-styles')) return;
  const style = document.createElement('style');
  style.id = 'navbar-styles';
  style.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500&display=swap');

    /* ── EQ bars ── */
    @keyframes eq1 { 0%,100%{height:5px}  50%{height:16px} }
    @keyframes eq2 { 0%,100%{height:12px} 50%{height:4px}  }
    @keyframes eq3 { 0%,100%{height:8px}  50%{height:18px} }
    @keyframes eq4 { 0%,100%{height:16px} 50%{height:6px}  }
    @keyframes eq5 { 0%,100%{height:4px}  50%{height:13px} }

    .eq-bar {
      width: 2px;
      border-radius: 1px;
      background: rgba(232,213,163,0.45);
      transform-origin: bottom;
    }
    .eq-bar:nth-child(1) { animation: eq1 1.2s infinite ease-in-out; }
    .eq-bar:nth-child(2) { animation: eq2 0.95s infinite ease-in-out; }
    .eq-bar:nth-child(3) { animation: eq3 1.35s infinite ease-in-out; }
    .eq-bar:nth-child(4) { animation: eq4 0.85s infinite ease-in-out; }
    .eq-bar:nth-child(5) { animation: eq5 1.1s infinite ease-in-out; }

    /* ── Navbar transitions ── */
    .navbar-root {
      transition: background 0.4s ease, border-color 0.4s ease;
    }
    .navbar-root.scrolled {
      background: rgba(5, 5, 9, 0.97) !important;
      border-bottom-color: rgba(255,255,255,0.06) !important;
    }
    .navbar-root.scrolled .navbar-top-line {
      opacity: 0.3;
    }

    /* ── Animated gradient line ── */
    @keyframes lineShift {
      0%   { background-position: 0% 50%; }
      50%  { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    .navbar-top-line {
      position: absolute;
      top: 0; left: 0; right: 0;
      height: 1px;
      background: linear-gradient(90deg,
        transparent 0%,
        rgba(232,213,163,0.5) 25%,
        rgba(255,255,255,0.3) 50%,
        rgba(232,213,163,0.5) 75%,
        transparent 100%);
      background-size: 200% 100%;
      animation: lineShift 5s ease infinite;
      pointer-events: none;
      opacity: 0.6;
      transition: opacity 0.4s ease;
    }

    /* ── Hamburger ── */
    .hamburger {
      display: none;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 5px;
      width: 38px;
      height: 38px;
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 10px;
      cursor: pointer;
      flex-shrink: 0;
      transition: background 0.2s ease, border-color 0.2s ease;
    }
    .hamburger:hover {
      background: rgba(255,255,255,0.08);
      border-color: rgba(255,255,255,0.15);
    }
    .hamburger span {
      display: block;
      width: 16px;
      height: 1px;
      background: rgba(255,255,255,0.7);
      border-radius: 2px;
      transition: transform 0.3s ease, opacity 0.3s ease;
    }
    .hamburger.open span:nth-child(1) { transform: translateY(6px) rotate(45deg); }
    .hamburger.open span:nth-child(2) { opacity: 0; transform: scaleX(0); }
    .hamburger.open span:nth-child(3) { transform: translateY(-6px) rotate(-45deg); }

    /* ── Mobile dropdown ── */
    .mobile-dropdown {
      max-height: 0;
      overflow: hidden;
      transition: max-height 0.4s cubic-bezier(0.22,1,0.36,1),
                  opacity 0.3s ease;
      opacity: 0;
    }
    .mobile-dropdown.open {
      max-height: 400px;
      opacity: 1;
    }
    .mobile-dropdown-inner {
      padding: 12px 20px 20px;
      border-top: 1px solid rgba(255,255,255,0.06);
    }

    @media (max-width: 640px) {
      .desktop-menu { display: none !important; }
      .hamburger    { display: flex !important; }
      .eq-bars      { display: none !important; }
    }
  `;
  document.head.appendChild(style);
};

const NavBarContainer = () => {
  const navRef  = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    injectStyles();
    const handleScroll = () => {
      if (!navRef.current) return;
      navRef.current.classList.toggle('scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, [menuOpen]);

  return (
    <header
      ref={navRef}
      className="navbar-root w-full sticky top-0 z-50"
      style={{
        background: 'rgba(8, 8, 12, 0.82)',
        backdropFilter: 'blur(28px)',
        WebkitBackdropFilter: 'blur(28px)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        position: 'relative',
      }}
    >
      {/* Animated top accent line */}
      <div className="navbar-top-line" />

      {/* Main bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 28px',
          height: '60px',
          maxWidth: '1280px',
          margin: '0 auto',
        }}
      >
        {/* Left: Logo + EQ indicator */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <Logo />
          <div
            className="eq-bars"
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              gap: '3px',
              height: '20px',
              opacity: 0.6,
              paddingLeft: '4px',
            }}
            aria-hidden="true"
          >
            {[...Array(5)].map((_, i) => (
              <div key={i} className="eq-bar" />
            ))}
          </div>
        </div>

        {/* Desktop menu */}
        <div className="desktop-menu">
          <Menu />
        </div>

        {/* Hamburger */}
        <button
          className={`hamburger${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile dropdown */}
      <div
        className={`mobile-dropdown${menuOpen ? ' open' : ''}`}
        style={{
          background: 'rgba(6, 6, 10, 0.98)',
          backdropFilter: 'blur(28px)',
        }}
      >
        <div className="mobile-dropdown-inner">
          <Menu onNavigate={() => setMenuOpen(false)} />
        </div>
      </div>
    </header>
  );
};

export default NavBarContainer;