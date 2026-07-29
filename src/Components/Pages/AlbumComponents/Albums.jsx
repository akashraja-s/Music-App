import React, { useContext, useState } from "react";
import { ContextAPI } from "../Context";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const injectStyles = () => {
  if (document.getElementById('albums-premium-styles')) return;
  const style = document.createElement('style');
  style.id = 'albums-premium-styles';
  style.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500&display=swap');

    .album-card {
      position: relative;
      overflow: hidden;
      border-radius: 16px;
      cursor: pointer;
      transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1),
                  box-shadow 0.4s ease,
                  border-color 0.4s ease;
    }
    .album-card:hover { transform: translateY(-6px) scale(1.02); }

    .card-shine {
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 50%);
      pointer-events: none;
      z-index: 2;
      border-radius: inherit;
      opacity: 0;
      transition: opacity 0.3s ease;
    }
    .album-card:hover .card-shine { opacity: 1; }

    .album-img-wrap {
      position: relative;
      overflow: hidden;
      border-radius: 10px;
      width: 100%;
      height: 160px;
    }
    .album-img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    .album-card:hover .album-img-wrap img { transform: scale(1.08); }

    .play-overlay {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, rgba(0,0,0,0.6), rgba(56,189,248,0.12));
      opacity: 0;
      transition: opacity 0.3s ease;
      backdrop-filter: blur(3px);
    }
    .album-card:hover .play-overlay { opacity: 1; }

    .play-btn {
      width: 46px;
      height: 46px;
      border-radius: 50%;
      background: linear-gradient(135deg, #38bdf8, #818cf8);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 0 24px rgba(56,189,248,0.55);
      transform: scale(0.7);
      transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    .album-card:hover .play-btn { transform: scale(1); }

    @keyframes floatOrb {
      0%, 100% { transform: translate(0, 0) scale(1); }
      33%  { transform: translate(30px, -20px) scale(1.1); }
      66%  { transform: translate(-20px, 15px) scale(0.95); }
    }
    @keyframes pulseRing {
      0%   { transform: scale(1); opacity: 0.6; }
      100% { transform: scale(2.2); opacity: 0; }
    }
    .pulse-ring { animation: pulseRing 2s ease-out infinite; }

    .genre-tag {
      font-size: 10px;
      font-weight: 500;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      padding: 3px 8px;
      border-radius: 999px;
      background: rgba(56,189,248,0.08);
      border: 1px solid rgba(56,189,248,0.18);
      color: rgba(56,189,248,0.65);
      white-space: nowrap;
    }
  `;
  document.head.appendChild(style);
};
injectStyles();

const FloatingOrbs = () => (
  <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
    {[
      { color: 'rgba(56,189,248,0.07)',  size: 600, x: '-10%', y: '5%',  dur: '18s', delay: '0s' },
      { color: 'rgba(139,92,246,0.06)', size: 500, x: '70%',  y: '40%', dur: '22s', delay: '3s' },
      { color: 'rgba(16,185,129,0.04)', size: 400, x: '30%',  y: '65%', dur: '15s', delay: '6s' },
    ].map((orb, i) => (
      <div key={i} style={{
        position: 'absolute',
        width: orb.size, height: orb.size,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
        left: orb.x, top: orb.y,
        filter: 'blur(50px)',
        animation: `floatOrb ${orb.dur} ease-in-out infinite`,
        animationDelay: orb.delay,
      }} />
    ))}
  </div>
);

const Albums = () => {
  const { allAlbums } = useContext(ContextAPI);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section
      className="w-full min-h-screen relative"
      style={{
        background: 'linear-gradient(160deg, #04070f 0%, #060a16 40%, #04070e 100%)',
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <FloatingOrbs />

      {/* Subtle grid lines */}
      <div className="fixed inset-0 pointer-events-none" style={{
        backgroundImage: `linear-gradient(rgba(56,189,248,0.025) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(56,189,248,0.025) 1px, transparent 1px)`,
        backgroundSize: '60px 60px',
        zIndex: 0,
      }} />

      <div className="relative px-6 md:px-10 pt-8 pb-4" style={{ zIndex: 1 }}>

        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, marginBottom: 4 }}>
            <div className="relative flex-shrink-0" style={{ width: 12, height: 12, marginBottom: 8 }}>
              <div className="pulse-ring absolute inset-0 rounded-full" style={{ background: 'rgba(56,189,248,0.5)' }} />
              <div className="rounded-full" style={{ width: 8, height: 8, background: '#38bdf8', boxShadow: '0 0 8px #38bdf8' }} />
            </div>
            <h1 style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(44px, 5.5vw, 76px)',
              letterSpacing: '0.06em',
              lineHeight: 1,
              background: 'linear-gradient(90deg, #ffffff 0%, #94a3b8 55%, #38bdf8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              margin: 0,
            }}>
              Your Library
            </h1>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginLeft: 20 }}>
            <div style={{ height: 1, width: 32, background: 'linear-gradient(90deg, #38bdf8, transparent)' }} />
            <p style={{ color: 'rgba(148,163,184,0.45)', fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', margin: 0 }}>
              {allAlbums?.length || 0} Collections
            </p>
          </div>
        </motion.div>

        {/* Grid — fixed columns so cards never overflow */}
        {allAlbums && allAlbums.length > 0 ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))',
            gap: '20px',
          }}>
            {allAlbums.map((album, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, scale: 0.93 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                onHoverStart={() => setHoveredIndex(index)}
                onHoverEnd={() => setHoveredIndex(null)}
              >
                <NavLink to="/album/albumDetails" state={album} style={{ textDecoration: 'none', display: 'block' }}>
                  <div
                    className="album-card"
                    style={{
                      background: 'linear-gradient(145deg, rgba(255,255,255,0.045), rgba(255,255,255,0.01))',
                      border: hoveredIndex === index
                        ? '1px solid rgba(56,189,248,0.28)'
                        : '1px solid rgba(255,255,255,0.06)',
                      boxShadow: hoveredIndex === index
                        ? '0 16px 48px rgba(0,0,0,0.6), 0 0 24px rgba(56,189,248,0.1)'
                        : '0 4px 16px rgba(0,0,0,0.4)',
                      padding: '10px 10px 12px',
                    }}
                  >
                    <div className="card-shine" />

                    {/* Fixed-height image */}
                    <div className="album-img-wrap">
                      <img src={album?.albumThumbnail} alt={album?.albumName} />
                      <div className="play-overlay">
                        <div className="play-btn">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                            <path d="M8 5v14l11-7z"/>
                          </svg>
                        </div>
                      </div>
                    </div>

                    {/* Info */}
                    <div style={{ padding: '10px 2px 0' }}>
                      <h2 style={{
                        fontWeight: 500,
                        fontSize: 13,
                        color: hoveredIndex === index ? '#e2e8f0' : 'rgba(226,232,240,0.8)',
                        margin: '0 0 3px 0',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                        transition: 'color 0.3s',
                      }}>
                        {album?.albumName}
                      </h2>

                      {album?.albumActors && (
                        <p style={{
                          fontSize: 11,
                          color: 'rgba(56,189,248,0.48)',
                          margin: '0 0 8px 0',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}>
                          {album.albumActors}
                        </p>
                      )}

                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        {album?.albumLanguage && <span className="genre-tag">{album.albumLanguage}</span>}
                        <AnimatePresence>
                          {hoveredIndex === index && (
                            <motion.span
                              initial={{ opacity: 0, x: 6 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: 6 }}
                              transition={{ duration: 0.18 }}
                              style={{ color: 'rgba(56,189,248,0.55)', fontSize: 10, letterSpacing: '0.1em' }}
                            >
                              OPEN →
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                </NavLink>
              </motion.div>
            ))}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '50vh' }}>
            <div style={{ fontSize: 56, marginBottom: 12 }}>🎵</div>
            <p style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 26,
              letterSpacing: '0.2em',
              color: 'rgba(56,189,248,0.3)',
              margin: 0,
            }}>No Albums Yet</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Albums;