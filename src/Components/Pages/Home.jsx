import React, { useContext, useRef, useState, useEffect } from "react";
import HomeSideBar from "./AlbumComponents/HomeSideBar";
import { Outlet, useLocation } from "react-router-dom";
import { addAlbumContext } from "../SongContext";
import dino from "../../assets/dino.png";
import BalloonAnimation from "./AlbumComponents/BalloonAnimation";
import confetti from "canvas-confetti";
import dinoRoar from "../../assets/dinoRoar.mp3";
import { motion, AnimatePresence } from "framer-motion";

const Home = () => {
  const { audioPlayerData } = useContext(addAlbumContext);
  const [showBalloons, setShowBalloons] = useState(false);
  const contentRef = useRef(null);
  const [scrollPercent, setScrollPercent] = useState(0);
  const audioRef = useRef(null);
  const location = useLocation();

  // Hide dino on album-detail pages (any route that isn't the root)
  // Adjust this check to match your actual route structure
  const isAlbumDetail = location.pathname.includes("/album") || location.pathname.includes("/details");
  const showDino = !isAlbumDetail;

  // Height of the fixed audio player bar
  const playerHeight = audioPlayerData?.length > 0 ? 90 : 0;
  // Dino pill sits directly above the player with a small gap
  const dinoBottom = playerHeight + 12;

  const handleClick = () => {
    if (contentRef.current) {
      contentRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
    setShowBalloons(true);
    confetti({ particleCount: 150, spread: 120, origin: { y: 0.6 } });
    setTimeout(() => setShowBalloons(false), 4000);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (!contentRef.current) return;
      const scrollTop = contentRef.current.scrollTop;
      const scrollHeight =
        contentRef.current.scrollHeight - contentRef.current.clientHeight;
      const percent = Math.round((scrollTop / scrollHeight) * 100);
      setScrollPercent(percent);
    };
    const ref = contentRef.current;
    ref?.addEventListener("scroll", handleScroll);
    return () => ref?.removeEventListener("scroll", handleScroll);
  }, []);

  const handleDinoDoubleClick = () => {
    if (audioRef.current) audioRef.current.play();
  };

  return (
    <section
      className="w-full h-screen flex relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #04070f 0%, #060a16 40%, #04070e 100%)' }}
    >
      {/* Scroll progress bar */}
      <div
        className="fixed top-0 left-0 h-[2px] z-50 transition-all duration-300"
        style={{
          width: `${scrollPercent}%`,
          background: 'linear-gradient(90deg, #38bdf8, #818cf8)',
          boxShadow: '0 0 8px rgba(56,189,248,0.6)',
        }}
      />

      {/* Sidebar */}
      <HomeSideBar />

      {/* Main Content */}
      <section
        ref={contentRef}
        className="flex-1 h-full flex flex-col overflow-y-scroll scrollbar-thin scrollbar-track-transparent scrollbar-thumb-sky-900"
        style={{
          // Extra bottom padding = player bar + dino pill height + breathing room
          paddingBottom: playerHeight + (showDino ? 130 : 20) + "px",
        }}
      >
        <Outlet />
      </section>

      {/* ── Dino pill ── always rendered when showDino, never inside scroll ── */}
      <AnimatePresence>
        {showDino && (
          <motion.div
            // Use pointer-events-none on wrapper so it never blocks scroll
            className="fixed z-40 flex justify-center pointer-events-none"
            style={{
              bottom: dinoBottom,
              // Offset to the right of the sidebar on desktop
              // On mobile sidebar is usually hidden, so left-0 right-0 is fine
              left: 0,
              right: 0,
            }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <motion.div
              className="pointer-events-auto flex flex-row items-center gap-4 px-5 py-3 rounded-2xl"
              style={{
                background: 'rgba(4, 8, 18, 0.92)',
                border: '1px solid rgba(56,189,248,0.22)',
                boxShadow: '0 0 40px rgba(56,189,248,0.08), 0 8px 32px rgba(0,0,0,0.7)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
              }}
            >
              {/* Bouncing Dino */}
              <motion.img
                src={dino}
                alt="Cartoon Dino"
                className="w-14 h-14 cursor-pointer flex-shrink-0"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                whileHover={{ scale: 1.15, rotate: -8 }}
                onDoubleClick={handleDinoDoubleClick}
                style={{ filter: 'drop-shadow(0 0 10px rgba(56,189,248,0.35))' }}
              />

              {/* Text + Button */}
              <div className="flex flex-col gap-2">
                <p style={{
                  fontSize: 9,
                  letterSpacing: '0.18em',
                  color: 'rgba(56,189,248,0.4)',
                  textTransform: 'uppercase',
                  lineHeight: 1,
                }}>
                  double-click dino for a surprise
                </p>

                <motion.button
                  onClick={handleClick}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative overflow-hidden px-5 py-1.5 rounded-lg text-sm font-semibold"
                  style={{
                    background: 'linear-gradient(135deg, rgba(56,189,248,0.14), rgba(139,92,246,0.14))',
                    border: '1px solid rgba(56,189,248,0.35)',
                    color: '#38bdf8',
                    boxShadow: '0 0 16px rgba(56,189,248,0.12)',
                    letterSpacing: '0.05em',
                    whiteSpace: 'nowrap',
                  }}
                >
                  🎵 Let's Listen to a Song
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {showBalloons && <BalloonAnimation />}
      <audio ref={audioRef} src={dinoRoar} preload="auto" />
    </section>
  );
};

export default Home;