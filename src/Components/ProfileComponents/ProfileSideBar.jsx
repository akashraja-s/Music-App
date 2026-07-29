import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
  { label: 'Profile',         to: '/profile',            end: true, icon: '👤', desc: 'Your info'     },
  { label: 'Update Profile',  to: 'updatedProfile',               icon: '✏️',  desc: 'Edit details'  },
  { label: 'Profile Photo',   to: 'updatedProfilePhoto',          icon: '🖼️',  desc: 'Change avatar' },
  { label: 'Password',        to: 'updatedPassword',              icon: '🔒',  desc: 'Security'      },
  { label: 'Delete Account',  to: 'deleteAccount',                icon: '🗑️',  desc: 'Danger zone'   },
]

/* ─────────────────────────────────────────
   MOBILE: horizontal bottom tab bar
───────────────────────────────────────── */
const MobileNav = () => (
  <>
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');
      .mob-nav {
        position: fixed; bottom: 0; left: 0; right: 0; z-index: 100;
        display: flex; align-items: center; justify-content: space-around;
        padding: 6px 4px calc(6px + env(safe-area-inset-bottom));
        background: rgba(10,12,18,0.96);
        border-top: 1px solid rgba(135,206,235,0.12);
        backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
        font-family: 'DM Sans', sans-serif;
      }
      .mob-tab {
        flex: 1; display: flex; flex-direction: column; align-items: center; gap: 3px;
        padding: 6px 2px; border-radius: 10px; text-decoration: none;
        transition: background 0.2s;
        -webkit-tap-highlight-color: transparent;
      }
      .mob-tab.active  { background: rgba(135,206,235,0.1); }
      .mob-tab:active  { background: rgba(135,206,235,0.07); }
      .mob-tab-icon {
        font-size: 18px; line-height: 1;
        filter: grayscale(1) opacity(0.4);
        transition: filter 0.2s, transform 0.2s;
      }
      .mob-tab.active .mob-tab-icon  { filter: none; transform: scale(1.12); }
      .mob-tab.danger .mob-tab-icon  { /* keep red tint on danger tab */ }
      .mob-tab-label {
        font-size: 9px; font-weight: 600; letter-spacing: 0.04em;
        text-transform: uppercase; color: rgba(255,255,255,0.3);
        transition: color 0.2s; white-space: nowrap;
      }
      .mob-tab.active .mob-tab-label { color: #87ceeb; }
      .mob-tab.danger.active .mob-tab-label { color: #fca5a5; }
      /* Active indicator dot above tab */
      .mob-tab-dot {
        width: 4px; height: 4px; border-radius: 50%;
        background: #87ceeb; box-shadow: 0 0 5px rgba(135,206,235,0.8);
        margin-bottom: 1px;
      }
    `}</style>

    <nav className="mob-nav">
      {navItems.map(({ label, to, end, icon }) => {
        const isDanger = label === 'Delete Account'
        // Shorten label for tight mobile space
        const shortLabel = label === 'Update Profile' ? 'Profile' : label === 'Profile Photo' ? 'Photo' : label === 'Delete Account' ? 'Delete' : label
        return (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => `mob-tab${isActive ? ' active' : ''}${isDanger ? ' danger' : ''}`}
          >
            {({ isActive }) => (
              <>
                {isActive && <span className="mob-tab-dot" style={{ background: isDanger ? '#ef4444' : '#87ceeb', boxShadow: isDanger ? '0 0 5px rgba(239,68,68,0.8)' : '0 0 5px rgba(135,206,235,0.8)' }} />}
                <span className="mob-tab-icon">{icon}</span>
                <span className="mob-tab-label">{shortLabel}</span>
              </>
            )}
          </NavLink>
        )
      })}
    </nav>
  </>
)

/* ─────────────────────────────────────────
   DESKTOP: vertical sidebar (unchanged)
───────────────────────────────────────── */
const DesktopSidebar = () => {
  const [_hovered, setHovered] = useState(null)

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500;600;700&display=swap');
        .psb-root {
          position: relative; width: 16%; min-height: 100%;
          display: flex; flex-direction: column; align-items: center;
          padding: 32px 0 24px; overflow: hidden;
          font-family: 'DM Sans', sans-serif;
          background: linear-gradient(170deg, rgba(18,22,32,0.97) 0%, rgba(12,15,22,0.99) 100%);
          border-right: 1px solid rgba(135,206,235,0.1);
          backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px);
        }
        .psb-link {
          position: relative; width: 100%; display: flex; align-items: center;
          gap: 10px; padding: 10px 14px; border-radius: 14px; text-decoration: none;
          overflow: hidden; transition: all 0.25s ease;
          border: 1px solid rgba(255,255,255,0.05); background: rgba(255,255,255,0.03);
        }
        .psb-link:hover { background: rgba(135,206,235,0.07); border-color: rgba(135,206,235,0.18); }
        .psb-link.active {
          background: linear-gradient(135deg, rgba(135,206,235,0.15) 0%, rgba(135,206,235,0.07) 100%);
          border-color: rgba(135,206,235,0.35);
          box-shadow: 0 0 20px rgba(135,206,235,0.1), inset 0 1px 0 rgba(135,206,235,0.12), inset 0 0 12px rgba(135,206,235,0.04);
        }
        .psb-icon-wrap {
          width: 32px; height: 32px; border-radius: 9px; display: flex; align-items: center;
          justify-content: center; font-size: 14px; flex-shrink: 0; transition: all 0.25s ease;
          background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.07);
        }
        .psb-link.active .psb-icon-wrap { background: rgba(135,206,235,0.15); border-color: rgba(135,206,235,0.3); box-shadow: 0 0 10px rgba(135,206,235,0.2); }
        .psb-link:hover .psb-icon-wrap { background: rgba(135,206,235,0.1); border-color: rgba(135,206,235,0.2); }
        .psb-label { font-size: 12.5px; font-weight: 600; line-height: 1.2; color: rgba(255,255,255,0.55); transition: color 0.2s; letter-spacing: 0.01em; }
        .psb-link:hover .psb-label { color: rgba(255,255,255,0.9); }
        .psb-link.active .psb-label { color: #87ceeb; }
        .psb-desc { font-size: 9.5px; color: rgba(255,255,255,0.22); letter-spacing: 0.04em; line-height: 1; margin-top: 2px; transition: color 0.2s; }
        .psb-link:hover .psb-desc { color: rgba(135,206,235,0.4); }
        .psb-link.active .psb-desc { color: rgba(135,206,235,0.55); }
        .psb-active-bar { position: absolute; left: 0; top: 50%; transform: translateY(-50%); width: 3px; height: 52%; border-radius: 0 3px 3px 0; background: linear-gradient(180deg, #87ceeb, rgba(135,206,235,0.4)); box-shadow: 0 0 8px rgba(135,206,235,0.6); }
        .psb-shimmer { position: absolute; inset: 0; pointer-events: none; background: linear-gradient(105deg, transparent 25%, rgba(135,206,235,0.08) 50%, transparent 75%); opacity: 0; transition: opacity 0.3s ease; }
        .psb-link:hover .psb-shimmer { opacity: 1; }
        .psb-link.danger:hover { background: rgba(239,68,68,0.06); border-color: rgba(239,68,68,0.2); }
        .psb-link.danger:hover .psb-label { color: rgba(252,165,165,0.9); }
        .psb-link.danger:hover .psb-desc  { color: rgba(252,165,165,0.4); }
        .psb-link.danger:hover .psb-icon-wrap { background: rgba(239,68,68,0.1); border-color: rgba(239,68,68,0.25); }
      `}</style>

      <motion.section
        className="psb-root"
        initial={{ x: -48, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 75, damping: 16 }}
      >
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, transparent, rgba(135,206,235,0.5), transparent)' }} />

        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.018,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '180px 180px' }} />

        <motion.div
          style={{ position: 'absolute', top: 20, left: '50%', transform: 'translateX(-50%)', width: 160, height: 160, borderRadius: '50%', pointerEvents: 'none', background: 'radial-gradient(circle, rgba(135,206,235,0.08) 0%, transparent 70%)', filter: 'blur(24px)' }}
          animate={{ scale: [1, 1.12, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        />

        <motion.div
          initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.4 }}
          style={{ width: '88%', marginBottom: 20 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
            <div style={{ width: 18, height: 2.5, background: '#87ceeb', borderRadius: 2 }} />
            <span style={{ fontSize: 9, letterSpacing: '0.2em', color: 'rgba(135,206,235,0.5)', textTransform: 'uppercase', fontWeight: 700 }}>Settings</span>
          </div>
          <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, color: 'rgba(255,255,255,0.85)', letterSpacing: '0.06em', lineHeight: 1, margin: 0 }}>My Account</p>
        </motion.div>

        <div style={{ width: '88%', height: 1, marginBottom: 16, background: 'linear-gradient(90deg, transparent, rgba(135,206,235,0.12), transparent)' }} />

        <motion.nav
          style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center' }}
          initial="hidden" animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } } }}
        >
          {navItems.map(({ label, to, end, icon, desc }, i) => {
            const isDanger = label === 'Delete Account'
            return (
              <motion.div key={to} style={{ width: '88%' }}
                variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 95, damping: 15 } } }}
                onHoverStart={() => setHovered(i)} onHoverEnd={() => setHovered(null)}
              >
                <NavLink to={to} end={end}
                  className={({ isActive }) => `psb-link${isActive ? ' active' : ''}${isDanger ? ' danger' : ''}`}
                >
                  {({ isActive }) => (
                    <>
                      <span className="psb-shimmer" />
                      {isActive && <span className="psb-active-bar" />}
                      <span className="psb-icon-wrap">{icon}</span>
                      <span style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                        <span className="psb-label">{label}</span>
                        <span className="psb-desc">{desc}</span>
                      </span>
                      <AnimatePresence>
                        {isActive && (
                          <motion.span
                            initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }} transition={{ duration: 0.2 }}
                            style={{ marginLeft: 'auto', width: 6, height: 6, borderRadius: '50%', background: '#87ceeb', boxShadow: '0 0 6px rgba(135,206,235,0.8)', flexShrink: 0 }}
                          />
                        )}
                      </AnimatePresence>
                    </>
                  )}
                </NavLink>
              </motion.div>
            )
          })}
        </motion.nav>

        <div style={{ flex: 1 }} />

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
          style={{ width: '88%', padding: '10px 12px', borderRadius: 12, background: 'rgba(135,206,235,0.04)', border: '1px solid rgba(135,206,235,0.08)', display: 'flex', alignItems: 'center', gap: 8 }}
        >
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#87ceeb', boxShadow: '0 0 6px rgba(135,206,235,0.7)' }} />
          <span style={{ fontSize: 9.5, color: 'rgba(135,206,235,0.4)', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600 }}>Account settings</span>
        </motion.div>

        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(135,206,235,0.12), transparent)' }} />
      </motion.section>
    </>
  )
}

/* ─────────────────────────────────────────
   EXPORT: renders correct variant per prop
───────────────────────────────────────── */
const ProfileSideBar = ({ mobile = false }) => {
  if (mobile) return <MobileNav />
  return <DesktopSidebar />
}

export default ProfileSideBar