import React, { useState, useRef, useEffect, useContext, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPause, FaVolumeDown, FaVolumeUp } from 'react-icons/fa';
import { IoPlayBackSharp, IoPlayForwardSharp, IoPlaySharp } from 'react-icons/io5';
import { RiRepeatLine, RiShuffleLine } from 'react-icons/ri';
import { IoChevronDown, IoEllipsisHorizontal } from 'react-icons/io5';
import { IoMdHeart, IoMdHeartEmpty } from 'react-icons/io';
import toast from 'react-hot-toast';
import { addAlbumContext } from '../SongContext';
import dancerGif from '../../assets/dancer3.gif';



const SliderStyles = () => (
  <style>{`
    .sp-range {
      -webkit-appearance: none;
      appearance: none;
      width: 100%;
      height: 36px;          /* big touch target for iOS */
      background: transparent;
      cursor: pointer;
      outline: none;
      display: block;
      padding: 0; margin: 0;
    }
    .sp-range::-webkit-slider-runnable-track {
      height: 4px;
      border-radius: 99px;
    }
    .sp-range::-moz-range-track {
      height: 4px;
      border-radius: 99px;
    }
    .sp-range::-webkit-slider-thumb {
      -webkit-appearance: none;
      width: 20px; height: 20px;
      border-radius: 50%;
      background: #fff;
      box-shadow: 0 1px 8px rgba(0,0,0,0.5);
      margin-top: -8px;   /* (20-4)/2 = 8 — perfectly centred */
    }
    .sp-range:active::-webkit-slider-thumb {
      transform: scale(1.25);
    }
    .sp-range::-moz-range-thumb {
      width: 20px; height: 20px;
      border: none; border-radius: 50%;
      background: #fff;
      box-shadow: 0 1px 8px rgba(0,0,0,0.5);
    }
  `}</style>
);
/* ── EQ bars ── */
const EqBars = ({ isPlaying, color = '#fff' }) => (
  <div className="flex items-end gap-[2px] h-3">
    {[0.5, 1, 0.7, 0.9, 0.6, 0.8, 0.4].map((h, i) => (
      <motion.span
        key={i}
        className="w-[2px] rounded-full"
        style={{ background: color, originY: 1, display: 'block' }}
        animate={isPlaying
          ? { scaleY: [h, 1, h * 0.3, 0.85, h], opacity: [0.6, 1, 0.5, 1, 0.6] }
          : { scaleY: 0.15, opacity: 0.3 }}
        transition={{ duration: 0.75, repeat: Infinity, delay: i * 0.1, ease: 'easeInOut' }}
      />
    ))}
  </div>
);

/* ── Scrolling text for long titles ── */
const MarqueeText = ({ text, className, style }) => {
  const ref = useRef(null);
  const [overflow, setOverflow] = useState(false);
  useEffect(() => {
    if (ref.current) setOverflow(ref.current.scrollWidth > ref.current.clientWidth + 2);
  }, [text]);
  return (
    <div className={`overflow-hidden ${className}`} style={style}>
      <motion.p
        ref={ref}
        style={{ whiteSpace: 'nowrap', display: 'inline-block', ...style }}
        animate={overflow ? { x: ['0%', '-50%'] } : { x: 0 }}
        transition={overflow ? { duration: 10, repeat: Infinity, ease: 'linear', repeatDelay: 1.5 } : {}}
      >
        {overflow ? `${text}     ${text}` : text}
      </motion.p>
    </div>
  );
};

/* ── Dancing GIF ── */
const DancingGif = ({ isPlaying }) => (
  <AnimatePresence>
    {isPlaying && (
      <motion.div
        className="fixed pointer-events-none z-[9998]"
        style={{ bottom: 80, right: 16 }}
        initial={{ opacity: 0, y: 40, scale: 0.6 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.75 }}
        transition={{ type: 'spring', stiffness: 320, damping: 22 }}
      >
        <motion.div
          className="absolute rounded-full pointer-events-none"
          style={{
            inset: '-20%',
            background: 'radial-gradient(circle, rgba(56,189,248,0.4) 0%, rgba(139,92,246,0.2) 50%, transparent 75%)',
            filter: 'blur(14px)',
          }}
          animate={{ opacity: [0.4, 0.85, 0.4], scale: [1, 1.25, 1] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.img
          src={dancerGif}
          alt="dancing"
          className="relative w-24 h-24 object-contain drop-shadow-2xl"
          animate={{ y: [0, -14, -4, -10, 0], rotate: [-5, 5, -2, 4, -5], scale: [1, 1.08, 1, 1.05, 1] }}
          transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    )}
  </AnimatePresence>
);

/* ════════════════════════════════════════════════════
   EXPANDED PLAYER — design unchanged
════════════════════════════════════════════════════ */
const ExpandedPlayer = ({
  title, artist, image, imgError, setImgError,
  isPlaying, setIsPlaying,
  trackProgress, duration, pct, isDragging, setIsDragging, isDraggingRef,
  isMute, setIsMute, volume, setVolume, volPct,
  isShuffle, setIsShuffle, isRepeat, setIsRepeat,
  handlePrevTrack, handleNextTrack,
  onScrub, onScrubEnd, formatTime, onClose,
}) => {
  const [liked, setLiked] = useState(false);

  return (
    <motion.div
      className="fixed inset-0 z-[10000] flex flex-col"
      style={{ fontFamily: "'DM Sans', sans-serif", overflow: 'hidden' }}
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', stiffness: 300, damping: 35 }}
    >
      {/* Full-screen blurred album art background */}
      <div className="absolute inset-0">
        {image && !imgError ? (
          <motion.img
            src={image} alt=""
            className="absolute inset-0 w-full h-full object-cover"
            style={{ filter: 'blur(60px) saturate(1.8) brightness(0.45)', transform: 'scale(1.2)' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}
          />
        ) : (
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)' }} />
        )}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.15) 30%, rgba(0,0,0,0.15) 60%, rgba(0,0,0,0.75) 100%)' }} />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.5) 100%)' }} />
      </div>

      {/* ── Top bar ── */}
      <div className="relative z-10 flex items-center justify-between px-5 pt-12 pb-2 flex-shrink-0">
        <motion.button onClick={onClose} whileTap={{ scale: 0.88 }} className="flex items-center justify-center" style={{ color: 'rgba(255,255,255,0.85)' }}>
          <IoChevronDown size={28} />
        </motion.button>
        <div className="text-center">
          <p style={{ fontSize: 11, letterSpacing: '0.15em', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', fontWeight: 600 }}>Now Playing</p>
          <p className="text-white font-semibold text-sm truncate" style={{ maxWidth: 180 }}>{artist}</p>
        </div>
        <motion.button whileTap={{ scale: 0.88 }} style={{ color: 'rgba(255,255,255,0.85)', width: 32 }}>
          <IoEllipsisHorizontal size={22} />
        </motion.button>
      </div>

      {/* ── Album art ── */}
      <div className="relative z-10 flex justify-center items-center flex-shrink-0" style={{ padding: '16px 24px 12px' }}>
        <motion.div
          className="relative overflow-hidden"
          style={{
            width: 'min(82vw, min(50vh, 340px))',
            height: 'min(82vw, min(50vh, 340px))',
            borderRadius: 16,
            boxShadow: isPlaying
              ? '0 40px 100px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.06)'
              : '0 28px 70px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04)',
          }}
          animate={isPlaying ? { scale: [1, 1.012, 1] } : { scale: 0.93 }}
          transition={isPlaying ? { duration: 3.5, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.4, ease: 'easeOut' }}
        >
          <AnimatePresence mode="wait">
            <motion.div key={`${image}-${imgError}`} className="w-full h-full"
              initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              {image && !imgError
                ? <img src={image} alt={title} className="w-full h-full object-cover" onError={() => setImgError(true)} />
                : <div className="w-full h-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #1e3a5f, #312e81)' }}><span style={{ fontSize: 72 }}>🎵</span></div>
              }
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      {/* ── Song info + like ── */}
      <div className="relative z-10 px-7 flex-shrink-0" style={{ paddingBottom: 8 }}>
        <AnimatePresence mode="wait">
          <motion.div key={title + artist}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0 flex-1">
                <MarqueeText text={title} style={{ fontSize: 'clamp(20px, 5.5vw, 26px)', fontWeight: 700, color: '#fff', letterSpacing: '-0.01em', lineHeight: 1.2 }} />
                <p className="mt-0.5 truncate" style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.01em' }}>{artist}</p>
              </div>
              <motion.button whileTap={{ scale: 0.8 }} onClick={() => setLiked(p => !p)} style={{ color: liked ? '#f87171' : 'rgba(255,255,255,0.45)', flexShrink: 0 }}>
                {liked ? <IoMdHeart size={24} /> : <IoMdHeartEmpty size={24} />}
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Progress bar ── */}
      <div className="relative z-10 px-7 flex-shrink-0" style={{ paddingBottom: 4 }}>
        <div className="relative flex items-center" style={{ height: 32 }}>
          <div className="absolute inset-x-0 rounded-full" style={{ height: 4, top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.2)' }}>
            <div className="h-full rounded-full" style={{ width: `${pct}%`, background: '#fff' }} />
          </div>
          <input type="range" value={trackProgress} step="0.5" min="0" max={duration || 1}
            onMouseDown={() => { isDraggingRef.current = true; setIsDragging(true); }}
            onTouchStart={() => { isDraggingRef.current = true; setIsDragging(true); }}
            onChange={e => onScrub(e.target.value)}
            onMouseUp={onScrubEnd} onTouchEnd={onScrubEnd}
            className="absolute inset-0 w-full opacity-0 cursor-pointer" style={{ height: 32 }} />
          <motion.div className="absolute top-1/2 -translate-y-1/2 rounded-full pointer-events-none"
            style={{ width: isDragging ? 18 : 14, height: isDragging ? 18 : 14, left: `calc(${pct}% - ${isDragging ? 9 : 7}px)`, background: '#fff', boxShadow: '0 1px 8px rgba(0,0,0,0.5)' }}
            animate={{ scale: isDragging ? 1.2 : 1 }} transition={{ duration: 0.12 }}
          />
        </div>
        <div className="flex justify-between" style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', fontFamily: 'monospace', marginTop: 2 }}>
          <span>{formatTime(trackProgress)}</span>
          <span>-{formatTime(duration - trackProgress)}</span>
        </div>
      </div>

      {/* ── Main controls ── */}
      <div className="relative z-10 px-7 flex-shrink-0" style={{ paddingBottom: 10 }}>
        <div className="flex items-center justify-between">
          <motion.button whileTap={{ scale: 0.8 }}
            onClick={() => { setIsShuffle(p => !p); toast(isShuffle ? '🔀 Off' : '🔀 On', { duration: 800 }); }}
            style={{ color: isShuffle ? '#fff' : 'rgba(255,255,255,0.4)', width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <RiShuffleLine size={20} />
          </motion.button>
          <motion.button whileTap={{ scale: 0.85, x: -3 }} onClick={handlePrevTrack}
            style={{ color: 'rgba(255,255,255,0.85)', width: 52, height: 52, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <IoPlayBackSharp size={32} />
          </motion.button>
          <motion.button whileTap={{ scale: 0.93 }} onClick={() => setIsPlaying(p => !p)}
            className="relative flex items-center justify-center rounded-full text-black flex-shrink-0"
            style={{ width: 70, height: 70, background: '#fff', boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }}>
            <AnimatePresence mode="wait">
              {isPlaying
                ? <motion.span key="pause" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ duration: 0.16, ease: 'backOut' }}><FaPause size={22} /></motion.span>
                : <motion.span key="play" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ duration: 0.16, ease: 'backOut' }}><IoPlaySharp size={26} style={{ marginLeft: 4 }} /></motion.span>
              }
            </AnimatePresence>
          </motion.button>
          <motion.button whileTap={{ scale: 0.85, x: 3 }} onClick={handleNextTrack}
            style={{ color: 'rgba(255,255,255,0.85)', width: 52, height: 52, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <IoPlayForwardSharp size={32} />
          </motion.button>
          <motion.button whileTap={{ scale: 0.8 }}
            onClick={() => { setIsRepeat(p => !p); toast(isRepeat ? '🔁 Off' : '🔁 On', { duration: 800 }); }}
            style={{ color: isRepeat ? '#fff' : 'rgba(255,255,255,0.4)', width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <RiRepeatLine size={20} />
          </motion.button>
        </div>
      </div>

{/* ── Volume ── native input, works on iOS ── */}
<div className="relative z-10 px-7 flex-shrink-0" style={{ paddingBottom: 32 }}>
  <div className="flex items-center gap-3">
    <FaVolumeDown style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, flexShrink: 0 }} />
    <input
      type="range" min="0" max="1" step="0.02"
      value={isMute ? 0 : volume}
      onChange={e => { const v = parseFloat(e.target.value); setVolume(v); if (v > 0 && isMute) setIsMute(false); }}
      className="sp-range flex-1"
      style={{
        background: `linear-gradient(to right,
          rgba(255,255,255,0.85) 0%,
          rgba(255,255,255,0.85) ${volPct}%,
          rgba(255,255,255,0.2) ${volPct}%,
          rgba(255,255,255,0.2) 100%)`,
      }}
    />
    <FaVolumeUp style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, flexShrink: 0 }} />
  </div>
</div>
    </motion.div>
  );
};

/* ════════════════════════════════════════
   MAIN COMPONENT
════════════════════════════════════════ */
const CustomAudioPlayer = ({ tracks }) => {
  const { songIndex, isPlaying, setIsPlaying, setSongIndex } = useContext(addAlbumContext);
  const [isMute,         setIsMute]         = useState(false);
  const [volume,         setVolume]         = useState(0.5);
  const [trackProgress,  setTrackProgress]  = useState(0);
  const [duration,       setDuration]       = useState(0);
  const [isDragging,     setIsDragging]     = useState(false);
  const [imgError,       setImgError]       = useState(false);
  const [isShuffle,      setIsShuffle]      = useState(false);
  const [isRepeat,       setIsRepeat]       = useState(false);
  const [isExpanded,     setIsExpanded]     = useState(false);

  const audioRef       = useRef(null);
  const intervalRef    = useRef(null);
  const isDraggingRef  = useRef(false);

  // ── Refs that the interval timer reads — always current, never stale ──
  const isPlayingRef   = useRef(isPlaying);
  const isRepeatRef    = useRef(isRepeat);
  const isShuffleRef   = useRef(isShuffle);
  const tracksRef      = useRef(tracks);
  const songIndexRef   = useRef(songIndex);
  const trackProgressRef = useRef(trackProgress);

  useEffect(() => { isPlayingRef.current  = isPlaying;     }, [isPlaying]);
  useEffect(() => { isRepeatRef.current   = isRepeat;      }, [isRepeat]);
  useEffect(() => { isShuffleRef.current  = isShuffle;     }, [isShuffle]);
  useEffect(() => { tracksRef.current     = tracks;        }, [tracks]);
  useEffect(() => { songIndexRef.current  = songIndex;     }, [songIndex]);
  useEffect(() => { trackProgressRef.current = trackProgress; }, [trackProgress]);

  // ── Audio element — created once ──
  useEffect(() => {
    const audio = new Audio();
    audio.crossOrigin = 'anonymous';
    audio.volume = 0.5;
    audioRef.current = audio;
    return () => {
      audio.pause();
      audio.src = '';
      clearInterval(intervalRef.current);
    };
  }, []);

  // ── Volume / mute ──
  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = volume;
    audioRef.current.muted  = isMute;
  }, [volume, isMute]);

  // ── startTimer — advances track progress & handles auto-advance ──
  // Defined with useCallback but deps are empty because it only
  // reads refs (always current) and stable setters from context.
  const startTimer = useCallback(() => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      const audio = audioRef.current;
      if (!audio) return;

      if (audio.ended) {
        clearInterval(intervalRef.current);

        if (isRepeatRef.current) {
          // Repeat: restart same song
          audio.currentTime = 0;
          audio.play().catch(console.error);
          startTimer();
          return;
        }

        // Advance to next track
        const list = tracksRef.current || [];
        const cur  = songIndexRef.current ?? 0;
        const next = isShuffleRef.current
          ? Math.floor(Math.random() * list.length)
          : cur < list.length - 1 ? cur + 1 : 0;

        setSongIndex(next);
        // songIndex change fires the load effect which plays if isPlayingRef = true
        // so just make sure isPlaying stays true
        isPlayingRef.current = true;
        setIsPlaying(true);
        return;
      }

      if (!isDraggingRef.current) {
        setTrackProgress(audio.currentTime);
      }
    }, 250);
  }, [setSongIndex, setIsPlaying]); // stable context setters only

  // ── Load & play when songIndex changes ──
  useEffect(() => {
    if (!tracks || !tracks.length || songIndex == null || !tracks[songIndex]) return;
    const audio = audioRef.current;
    if (!audio) return;

    const { songUrl } = tracks[songIndex];
    if (!songUrl) return;

    clearInterval(intervalRef.current);
    setTrackProgress(0);
    setDuration(0);
    setImgError(false);

    audio.pause();
    audio.src   = songUrl;
    audio.load();

    const onMeta    = () => setDuration(audio.duration || 0);
    const onCanPlay = () => {
      if (isPlayingRef.current) {
        audio.play().catch(console.error);
        startTimer();
      }
    };

    audio.addEventListener('loadedmetadata', onMeta);
    audio.addEventListener('canplay', onCanPlay, { once: true });
    return () => {
      audio.removeEventListener('loadedmetadata', onMeta);
      audio.removeEventListener('canplay', onCanPlay);
    };
  }, [songIndex, tracks, startTimer]);

  // ── React to isPlaying toggle ──
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      if (audio.src && audio.readyState >= 2) {
        audio.play().catch(console.error);
        startTimer();
      }
    } else {
      clearInterval(intervalRef.current);
      audio.pause();
    }
  }, [isPlaying, startTimer]);

  // ── Media Session (iOS/Android lock screen) ──
  useEffect(() => {
    if (!('mediaSession' in navigator)) return;
    if (!tracks || !tracks[songIndex]) return;
    const { songName: t, songActors: a, songThumbnail: img } = tracks[songIndex];
    navigator.mediaSession.metadata = new MediaMetadata({
      title: t || '', artist: a || '', album: '',
      artwork: img ? [{ src: img, sizes: '512x512', type: 'image/jpeg' }] : [],
    });
    // Action handlers reference refs so they're always current
    navigator.mediaSession.setActionHandler('play',          () => setIsPlaying(true));
    navigator.mediaSession.setActionHandler('pause',         () => setIsPlaying(false));
    navigator.mediaSession.setActionHandler('previoustrack', () => {
      if (trackProgressRef.current > 3 && audioRef.current) {
        audioRef.current.currentTime = 0;
        setTrackProgress(0);
        return;
      }
      const list = tracksRef.current || [];
      const cur  = songIndexRef.current ?? 0;
      setSongIndex(cur > 0 ? cur - 1 : list.length - 1);
      setIsPlaying(true);
    });
    navigator.mediaSession.setActionHandler('nexttrack', () => {
      if (isRepeatRef.current && audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(console.error);
        return;
      }
      const list = tracksRef.current || [];
      const cur  = songIndexRef.current ?? 0;
      const next = isShuffleRef.current
        ? Math.floor(Math.random() * list.length)
        : cur < list.length - 1 ? cur + 1 : 0;
      setSongIndex(next);
      setIsPlaying(true);
    });
  }, [songIndex, tracks, setSongIndex, setIsPlaying]);

  // ══ GUARD — must be after ALL hooks ══
  if (!tracks || !tracks.length || songIndex == null || !tracks[songIndex]) return null;

  const { songName: title, songActors: artist, songThumbnail: image } = tracks[songIndex];

  // ── Button handlers — read refs so always current, no stale closure ──
  const handleNextTrack = () => {
    if (isRepeatRef.current && audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(console.error);
      return;
    }
    const list = tracksRef.current || [];
    const cur  = songIndexRef.current ?? 0;
    const next = isShuffleRef.current
      ? Math.floor(Math.random() * list.length)
      : cur < list.length - 1 ? cur + 1 : 0;
    setSongIndex(next);
    setIsPlaying(true);
  };

  const handlePrevTrack = () => {
    if (trackProgressRef.current > 3 && audioRef.current) {
      audioRef.current.currentTime = 0;
      setTrackProgress(0);
      return;
    }
    const list = tracksRef.current || [];
    const cur  = songIndexRef.current ?? 0;
    setSongIndex(cur > 0 ? cur - 1 : list.length - 1);
    setIsPlaying(true);
  };

  const onScrub = (value) => {
    const t = parseFloat(value);
    if (audioRef.current) audioRef.current.currentTime = t;
    setTrackProgress(t);
  };

  const onScrubEnd = () => {
    isDraggingRef.current = false;
    setIsDragging(false);
    if (isPlaying) startTimer();
  };

  const formatTime = (t) => {
    if (!t || isNaN(t)) return '0:00';
    return `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
  };

  const pct    = duration ? (trackProgress / duration) * 100 : 0;
  const volPct = (isMute ? 0 : volume) * 100;

  const sharedProps = {
    title, artist, image, imgError, setImgError,
    isPlaying, setIsPlaying,
    trackProgress, duration, pct, isDragging, setIsDragging, isDraggingRef,
    isMute, setIsMute, volume, setVolume, volPct,
    isShuffle, setIsShuffle, isRepeat, setIsRepeat,
    handlePrevTrack, handleNextTrack,
    onScrub, onScrubEnd, formatTime,
    onClose: () => setIsExpanded(false),
  };

  return (
    <>
      <AnimatePresence>
        {isExpanded && <ExpandedPlayer {...sharedProps} />}
      </AnimatePresence>

      {!isExpanded && <DancingGif isPlaying={isPlaying} />}

      {/* ══════════ MINI BAR ══════════ */}
      <motion.div
        style={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 9999 }}
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Progress strip */}
        <div style={{ height: 3, background: 'rgba(255,255,255,0.12)', position: 'relative' }}>
          <div style={{ height: '100%', width: `${pct}%`, background: '#fff', transition: 'width 0.3s linear' }} />
        </div>

        {/* Blurred bg */}
        <div className="absolute inset-0" style={{ backdropFilter: 'blur(30px)', WebkitBackdropFilter: 'blur(30px)', zIndex: 0 }} />
        {image && !imgError && (
          <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            style={{ filter: 'blur(40px) saturate(2) brightness(0.3)', transform: 'scale(1.3)', opacity: 0.9, zIndex: 0 }} />
        )}
        <div className="absolute inset-0" style={{ background: 'rgba(10,10,20,0.55)', zIndex: 0 }} />

        {/* Content */}
        <div className="relative z-10 flex items-center px-4 py-3 gap-3">
          {/* Thumbnail */}
          <motion.div
            className="relative flex-shrink-0 cursor-pointer rounded-lg overflow-hidden"
            style={{ width: 46, height: 46, boxShadow: '0 4px 16px rgba(0,0,0,0.5)' }}
            onClick={() => setIsExpanded(true)}
            whileTap={{ scale: 0.92 }}
          >
            {image && !imgError
              ? <img src={image} alt={title} className="w-full h-full object-cover" onError={() => setImgError(true)} />
              : <div className="w-full h-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #1e3a5f, #312e81)' }}><span style={{ fontSize: 18 }}>🎵</span></div>
            }
          </motion.div>

          {/* Info */}
          <div className="flex-1 min-w-0 cursor-pointer" onClick={() => setIsExpanded(true)}>
            <p className="text-white font-semibold text-sm truncate leading-tight">{title}</p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <EqBars isPlaying={isPlaying} color="rgba(255,255,255,0.6)" />
              <p className="text-xs truncate" style={{ color: 'rgba(255,255,255,0.5)' }}>{artist}</p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-1 flex-shrink-0">
            <motion.button whileTap={{ scale: 0.78 }} onClick={handlePrevTrack}
              style={{ color: 'rgba(255,255,255,0.75)', padding: 8 }}>
              <IoPlayBackSharp size={20} />
            </motion.button>

            <motion.button whileTap={{ scale: 0.88 }} onClick={() => setIsPlaying(p => !p)}
              className="relative flex items-center justify-center rounded-full text-black flex-shrink-0"
              style={{ width: 42, height: 42, background: '#fff', boxShadow: '0 4px 14px rgba(0,0,0,0.4)' }}>
              <AnimatePresence mode="wait">
                {isPlaying
                  ? <motion.span key="pause" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ duration: 0.15 }}><FaPause size={14} /></motion.span>
                  : <motion.span key="play"  initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ duration: 0.15 }}><IoPlaySharp size={16} style={{ marginLeft: 2 }} /></motion.span>
                }
              </AnimatePresence>
            </motion.button>

            <motion.button whileTap={{ scale: 0.78 }} onClick={handleNextTrack}
              style={{ color: 'rgba(255,255,255,0.75)', padding: 8 }}>
              <IoPlayForwardSharp size={20} />
            </motion.button>
          </div>
        </div>

        {/* iOS safe area */}
        <div style={{ height: 'env(safe-area-inset-bottom, 0px)', background: 'rgba(10,10,20,0.55)' }} />
      </motion.div>
    </>
  );
};

export default CustomAudioPlayer;

// import React, { useState, useRef, useEffect, useContext, useCallback } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { FaPause } from 'react-icons/fa';
// import { IoPlayBackSharp, IoPlayForwardSharp, IoPlaySharp } from 'react-icons/io5';
// import { RiRepeatLine, RiShuffleLine } from 'react-icons/ri';
// import { IoChevronDown, IoEllipsisHorizontal } from 'react-icons/io5';
// import { IoMdHeart, IoMdHeartEmpty } from 'react-icons/io';
// import { HiVolumeUp, HiVolumeOff } from 'react-icons/hi';
// import toast from 'react-hot-toast';
// import { addAlbumContext } from '../SongContext';
// import dancerGif from '../../assets/dancer3.gif';

// /* ═══════════════════════════════════════
//    SHARED STYLES / TOKENS
// ═══════════════════════════════════════ */
// const C = {
//   bg: '#07090f',
//   surface: 'rgba(255,255,255,0.05)',
//   border: 'rgba(255,255,255,0.08)',
//   textPrimary: '#f0f0f5',
//   textMuted: 'rgba(255,255,255,0.38)',
//   accent: '#7c5cfc',          // violet
//   accentB: '#38bdf8',         // sky
//   gradPlay: 'linear-gradient(135deg,#7c5cfc 0%,#3b82f6 100%)',
//   gradProgress: 'linear-gradient(to right,#7c5cfc,#38bdf8)',
// };

// /* ═══════════════════════════════════════
//    EQ BARS
// ═══════════════════════════════════════ */
// const EqBars = ({ isPlaying }) => (
//   <div style={{ display: 'flex', alignItems: 'flex-end', gap: 1.5, height: 11, flexShrink: 0 }}>
//     {[0.45, 1, 0.6, 0.9, 0.5].map((h, i) => (
//       <motion.span key={i}
//         style={{ width: 2.5, borderRadius: 2, display: 'block', background: C.accent, transformOrigin: 'bottom' }}
//         animate={isPlaying
//           ? { scaleY: [h, 1, h * 0.2, 0.85, h], opacity: [0.6, 1, 0.4, 1, 0.6] }
//           : { scaleY: 0.2, opacity: 0.25 }}
//         transition={{ duration: 0.85, repeat: Infinity, delay: i * 0.13, ease: 'easeInOut' }}
//       />
//     ))}
//   </div>
// );

// /* ═══════════════════════════════════════
//    MARQUEE TEXT
// ═══════════════════════════════════════ */
// const Marquee = ({ text, fontSize = 22, bold = true }) => {
//   const outerRef = useRef(null);
//   const innerRef = useRef(null);
//   const [shouldScroll, setShouldScroll] = useState(false);

//   useEffect(() => {
//     if (!outerRef.current || !innerRef.current) return;
//     setShouldScroll(innerRef.current.scrollWidth > outerRef.current.clientWidth + 2);
//   }, [text]);

//   return (
//     <div ref={outerRef} style={{ overflow: 'hidden', width: '100%' }}>
//       <motion.span
//         ref={innerRef}
//         style={{
//           display: 'inline-block', whiteSpace: 'nowrap',
//           fontSize, fontWeight: bold ? 700 : 500,
//           color: C.textPrimary, letterSpacing: '-0.02em',
//           fontFamily: "'DM Sans', sans-serif",
//         }}
//         animate={shouldScroll ? { x: ['0%', '-50%'] } : { x: 0 }}
//         transition={shouldScroll
//           ? { duration: 14, repeat: Infinity, ease: 'linear', repeatDelay: 2 }
//           : {}}
//       >
//         {shouldScroll ? `${text}          ${text}` : text}
//       </motion.span>
//     </div>
//   );
// };

// /* ═══════════════════════════════════════
//    GLOBAL SLIDER CSS
//    Styling the native range input directly
//    is the ONLY reliable way to get a
//    perfectly aligned thumb on all browsers.
//    We inject one <style> block once.
// ═══════════════════════════════════════ */
// const SliderStyles = () => (
//   <style>{`
//     /* ── progress slider ── */
//     .cap-progress {
//       -webkit-appearance: none;
//       appearance: none;
//       width: 100%;
//       height: 20px;
//       background: transparent;
//       cursor: pointer;
//       outline: none;
//       display: block;
//     }
//     /* WebKit / Blink (Chrome, Safari, Edge) */
//     .cap-progress::-webkit-slider-runnable-track {
//       height: 4px;
//       border-radius: 99px;
//       background: rgba(255,255,255,0.12);
//     }
//     .cap-progress::-webkit-slider-thumb {
//       -webkit-appearance: none;
//       width: 14px;
//       height: 14px;
//       border-radius: 50%;
//       background: #ffffff;
//       box-shadow: 0 0 0 3px rgba(124,92,252,0.45), 0 2px 8px rgba(0,0,0,0.5);
//       margin-top: -5px; /* (14-4)/2 = 5 — centres thumb on 4px track */
//       transition: transform 0.1s;
//     }
//     .cap-progress:active::-webkit-slider-thumb {
//       transform: scale(1.35);
//     }
//     /* Firefox */
//     .cap-progress::-moz-range-track {
//       height: 4px;
//       border-radius: 99px;
//       background: rgba(255,255,255,0.12);
//     }
//     .cap-progress::-moz-range-thumb {
//       width: 14px;
//       height: 14px;
//       border: none;
//       border-radius: 50%;
//       background: #ffffff;
//       box-shadow: 0 0 0 3px rgba(124,92,252,0.45), 0 2px 8px rgba(0,0,0,0.5);
//     }

//     /* ── volume slider ── */
//     .cap-volume {
//       -webkit-appearance: none;
//       appearance: none;
//       width: 100%;
//       height: 16px;
//       background: transparent;
//       cursor: pointer;
//       outline: none;
//       display: block;
//     }
//     .cap-volume::-webkit-slider-runnable-track {
//       height: 3px;
//       border-radius: 99px;
//       background: rgba(255,255,255,0.12);
//     }
//     .cap-volume::-webkit-slider-thumb {
//       -webkit-appearance: none;
//       width: 12px;
//       height: 12px;
//       border-radius: 50%;
//       background: #ffffff;
//       box-shadow: 0 1px 6px rgba(0,0,0,0.5);
//       margin-top: -4.5px; /* (12-3)/2 = 4.5 */
//     }
//     .cap-volume::-moz-range-track {
//       height: 3px;
//       border-radius: 99px;
//       background: rgba(255,255,255,0.12);
//     }
//     .cap-volume::-moz-range-thumb {
//       width: 12px;
//       height: 12px;
//       border: none;
//       border-radius: 50%;
//       background: #ffffff;
//       box-shadow: 0 1px 6px rgba(0,0,0,0.5);
//     }
//   `}</style>
// );

// /* ═══════════════════════════════════════
//    PROGRESS SLIDER
//    Fill is drawn via a CSS linear-gradient
//    on the track itself, computed from pct.
// ═══════════════════════════════════════ */
// const ProgressSlider = ({ value, max, onChange, onStart, onEnd }) => {
//   const pct = max ? (value / max) * 100 : 0;
//   // The inline background gradient on the input element itself
//   // acts as the track fill — this works on WebKit/Blink/Firefox.
//   const fillGradient = `linear-gradient(to right, #7c5cfc 0%, #38bdf8 ${pct}%, rgba(255,255,255,0.12) ${pct}%)`;

//   return (
//     <div style={{ width: '100%' }}>
//       <input
//         className="cap-progress"
//         type="range" min="0" max={max || 1} step="0.5" value={value}
//         onMouseDown={onStart} onTouchStart={onStart}
//         onChange={e => onChange(e.target.value)}
//         onMouseUp={onEnd} onTouchEnd={onEnd}
//         style={{ background: fillGradient }}
//       />
//     </div>
//   );
// };

// /* ═══════════════════════════════════════
//    VOLUME SLIDER
// ═══════════════════════════════════════ */
// const VolumeSlider = ({ value, isMute, onChange }) => {
//   const v   = isMute ? 0 : value;
//   const pct = v * 100;
//   return (
//     <input
//       className="cap-volume"
//       type="range" min="0" max="1" step="0.02" value={v}
//       onChange={e => onChange(parseFloat(e.target.value))}
//       style={{
//         background: `linear-gradient(to right, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.55) ${pct}%, rgba(255,255,255,0.12) ${pct}%)`,
//       }}
//     />
//   );
// };

// /* ═══════════════════════════════════════
//    DANCING GIF
// ═══════════════════════════════════════ */
// const DancingGif = ({ isPlaying }) => (
//   <AnimatePresence>
//     {isPlaying && (
//       <motion.div
//         className="fixed pointer-events-none"
//         style={{ bottom: 72, right: 12, zIndex: 9998 }}
//         initial={{ opacity: 0, y: 36, scale: 0.5 }}
//         animate={{ opacity: 1, y: 0, scale: 1 }}
//         exit={{ opacity: 0, y: 24, scale: 0.6 }}
//         transition={{ type: 'spring', stiffness: 340, damping: 24 }}
//       >
//         <motion.div style={{
//           position: 'absolute', inset: '-30%', borderRadius: '50%',
//           background: 'radial-gradient(circle, rgba(124,92,252,0.5) 0%, rgba(56,189,248,0.2) 55%, transparent 80%)',
//           filter: 'blur(18px)',
//         }}
//           animate={{ opacity: [0.3, 0.75, 0.3], scale: [1, 1.28, 1] }}
//           transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
//         />
//         <motion.img src={dancerGif} alt=""
//           style={{ width: 76, height: 76, objectFit: 'contain', position: 'relative', filter: 'drop-shadow(0 6px 18px rgba(0,0,0,0.65))' }}
//           animate={{ y: [0, -12, -3, -9, 0], rotate: [-4, 4, -2, 3, -4], scale: [1, 1.07, 1, 1.04, 1] }}
//           transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
//         />
//       </motion.div>
//     )}
//   </AnimatePresence>
// );

// /* ═══════════════════════════════════════
//    ICON BUTTON helper
// ═══════════════════════════════════════ */
// const Btn = ({ onClick, children, active, size = 40, color, bg }) => (
//   <motion.button whileTap={{ scale: 0.78 }} onClick={onClick}
//     style={{
//       width: size, height: size, borderRadius: size / 2.5,
//       display: 'flex', alignItems: 'center', justifyContent: 'center',
//       color: color || (active ? C.accent : 'rgba(255,255,255,0.55)'),
//       background: bg || (active ? `rgba(124,92,252,0.12)` : 'transparent'),
//       border: 'none', cursor: 'pointer', flexShrink: 0,
//     }}>
//     {children}
//   </motion.button>
// );

// /* ═══════════════════════════════════════════════════════
//    EXPANDED PLAYER
// ═══════════════════════════════════════════════════════ */
// const ExpandedPlayer = ({
//   title, artist, image, imgError, setImgError,
//   isPlaying, setIsPlaying,
//   trackProgress, duration, pct, isDragging, setIsDragging, isDraggingRef,
//   isMute, setIsMute, volume, setVolume, volPct,
//   isShuffle, setIsShuffle, isRepeat, setIsRepeat,
//   handlePrevTrack, handleNextTrack,
//   onScrub, onScrubEnd, formatTime, onClose,
// }) => {
//   const [liked, setLiked] = useState(false);

//   return (
//     <motion.div
//       style={{
//         position: 'fixed', inset: 0, zIndex: 10000,
//         display: 'flex', flexDirection: 'column',
//         fontFamily: "'DM Sans', sans-serif",
//         overflow: 'hidden', background: C.bg,
//       }}
//       initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
//       transition={{ type: 'spring', stiffness: 310, damping: 36 }}
//     >
//       {/* ── blurred art bg ── */}
//       <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
//         {image && !imgError && (
//           <motion.img src={image} alt=""
//             style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(80px) saturate(1.8) brightness(0.22)', transform: 'scale(1.3)' }}
//             initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7 }}
//           />
//         )}
//         <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom,rgba(7,9,15,0.45) 0%,rgba(7,9,15,0.1) 30%,rgba(7,9,15,0.6) 65%,rgba(7,9,15,0.97) 100%)' }} />
//       </div>

//       {/* scrollable inner — prevents overflow on small phones */}
//       <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>

//         {/* ── TOP BAR ── */}
//         <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 'max(env(safe-area-inset-top,0px),44px) 18px 4px' }}>
//           <Btn onClick={onClose} size={36}
//             color="rgba(255,255,255,0.7)"
//             bg="rgba(255,255,255,0.07)">
//             <IoChevronDown size={18} />
//           </Btn>
//           <div style={{ textAlign: 'center' }}>
//             <p style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: C.textMuted, fontWeight: 700 }}>Now Playing</p>
//             <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', fontWeight: 600, marginTop: 1, maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{artist}</p>
//           </div>
//           <Btn size={36} color="rgba(255,255,255,0.7)" bg="rgba(255,255,255,0.07)">
//             <IoEllipsisHorizontal size={16} />
//           </Btn>
//         </div>

//         {/* ── ALBUM ART ── */}
//         <div style={{ display: 'flex', justifyContent: 'center', padding: '14px 28px 10px' }}>
//           <motion.div
//             style={{
//               width: 'min(72vw, 280px)', height: 'min(72vw, 280px)',
//               borderRadius: 20, overflow: 'hidden', flexShrink: 0,
//               boxShadow: isPlaying
//                 ? `0 28px 72px rgba(0,0,0,0.75), 0 0 0 1px rgba(255,255,255,0.07), 0 0 48px rgba(124,92,252,0.18)`
//                 : '0 20px 56px rgba(0,0,0,0.65), 0 0 0 1px rgba(255,255,255,0.05)',
//             }}
//             animate={isPlaying ? { scale: [1, 1.014, 1] } : { scale: 0.93 }}
//             transition={isPlaying ? { duration: 4, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.45 }}
//           >
//             <AnimatePresence mode="wait">
//               <motion.div key={`${image}-${imgError}`} style={{ width: '100%', height: '100%' }}
//                 initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
//                 {image && !imgError
//                   ? <img src={image} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={() => setImgError(true)} />
//                   : <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg,#1e3a5f,#312e81)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//                       <span style={{ fontSize: 60 }}>🎵</span>
//                     </div>
//                 }
//               </motion.div>
//             </AnimatePresence>
//           </motion.div>
//         </div>

//         {/* ── SONG INFO ── */}
//         <div style={{ padding: '0 24px 10px' }}>
//           <AnimatePresence mode="wait">
//             <motion.div key={title + artist}
//               initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
//               <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 }}>
//                 <div style={{ flex: 1, minWidth: 0 }}>
//                   <Marquee text={title} fontSize={'clamp(18px,5vw,22px)'} />
//                   <p style={{ fontSize: 13, color: C.textMuted, marginTop: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{artist}</p>
//                 </div>
//                 <motion.button whileTap={{ scale: 0.75 }} onClick={() => setLiked(p => !p)}
//                   style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '2px 0 0', flexShrink: 0, color: liked ? '#f87171' : 'rgba(255,255,255,0.28)' }}>
//                   {liked ? <IoMdHeart size={22} /> : <IoMdHeartEmpty size={22} />}
//                 </motion.button>
//               </div>
//             </motion.div>
//           </AnimatePresence>
//         </div>

//         {/* ── PROGRESS BAR ── */}
//         <div style={{ padding: '0 24px 2px' }}>
//           <ProgressSlider
//             value={trackProgress} max={duration}
//             onChange={onScrub}
//             onStart={() => { isDraggingRef.current = true; setIsDragging(true); }}
//             onEnd={onScrubEnd}
//           />
//           <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 2 }}>
//             <span style={{ fontSize: 10.5, color: C.textMuted, fontVariantNumeric: 'tabular-nums', letterSpacing: '0.04em' }}>{formatTime(trackProgress)}</span>
//             <span style={{ fontSize: 10.5, color: C.textMuted, fontVariantNumeric: 'tabular-nums', letterSpacing: '0.04em' }}>-{formatTime(duration - trackProgress)}</span>
//           </div>
//         </div>

//         {/* ── CONTROLS ── */}
//         <div style={{ padding: '6px 16px 6px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
//           <Btn onClick={() => { setIsShuffle(p => !p); toast(isShuffle ? '🔀 Off' : '🔀 On', { duration: 700 }); }} active={isShuffle}>
//             <RiShuffleLine size={18} />
//           </Btn>

//           <Btn onClick={handlePrevTrack} size={50} color="rgba(255,255,255,0.75)">
//             <IoPlayBackSharp size={26} />
//           </Btn>

//           {/* Play/Pause — the centrepiece */}
//           <motion.button whileTap={{ scale: 0.9 }} onClick={() => setIsPlaying(p => !p)}
//             style={{
//               width: 64, height: 64, borderRadius: '50%',
//               background: C.gradPlay, border: 'none', cursor: 'pointer',
//               display: 'flex', alignItems: 'center', justifyContent: 'center',
//               color: '#fff', position: 'relative', flexShrink: 0,
//               boxShadow: isPlaying
//                 ? '0 0 0 1.5px rgba(124,92,252,0.5), 0 8px 32px rgba(124,92,252,0.6)'
//                 : '0 6px 22px rgba(0,0,0,0.55)',
//             }}>
//             <AnimatePresence mode="wait">
//               {isPlaying
//                 ? <motion.span key="p" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0, rotate: 90 }} transition={{ duration: 0.16, ease: 'backOut' }}>
//                     <FaPause size={20} />
//                   </motion.span>
//                 : <motion.span key="pl" initial={{ scale: 0, rotate: 90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0, rotate: -90 }} transition={{ duration: 0.16, ease: 'backOut' }}>
//                     <IoPlaySharp size={24} style={{ marginLeft: 3 }} />
//                   </motion.span>
//               }
//             </AnimatePresence>
//             {isPlaying && (
//               <motion.span style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '1.5px solid rgba(124,92,252,0.6)' }}
//                 animate={{ scale: [1, 1.6], opacity: [0.7, 0] }}
//                 transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }} />
//             )}
//           </motion.button>

//           <Btn onClick={handleNextTrack} size={50} color="rgba(255,255,255,0.75)">
//             <IoPlayForwardSharp size={26} />
//           </Btn>

//           <Btn onClick={() => { setIsRepeat(p => !p); toast(isRepeat ? '🔁 Off' : '🔁 On', { duration: 700 }); }} active={isRepeat}
//             color={isRepeat ? C.accentB : undefined} bg={isRepeat ? 'rgba(56,189,248,0.1)' : undefined}>
//             <RiRepeatLine size={18} />
//           </Btn>
//         </div>

//         {/* ── VOLUME ── compact, horizontal, correct alignment ── */}
//         <div style={{ padding: '4px 24px', display: 'flex', alignItems: 'center', gap: 10 }}>
//           <motion.button whileTap={{ scale: 0.8 }} onClick={() => setIsMute(p => !p)}
//             style={{ background: 'none', border: 'none', cursor: 'pointer', flexShrink: 0, color: isMute ? '#f87171' : C.textMuted, display: 'flex', alignItems: 'center' }}>
//             {isMute ? <HiVolumeOff size={16} /> : <HiVolumeUp size={16} />}
//           </motion.button>

//           <div style={{ flex: 1 }}>
//             <VolumeSlider value={volume} isMute={isMute} onChange={v => { setVolume(v); if (v > 0 && isMute) setIsMute(false); }} />
//           </div>

//           <span style={{ fontSize: 10, color: C.textMuted, fontVariantNumeric: 'tabular-nums', minWidth: 28, textAlign: 'right', letterSpacing: '0.04em' }}>
//             {isMute ? 'off' : `${Math.round(volPct)}%`}
//           </span>
//         </div>

//         {/* bottom safe area */}
//         <div style={{ height: 'max(env(safe-area-inset-bottom,0px),16px)' }} />
//       </div>
//     </motion.div>
//   );
// };

// /* ═══════════════════════════════════════════════════════
//    MAIN COMPONENT
// ═══════════════════════════════════════════════════════ */
// const CustomAudioPlayer = ({ tracks }) => {
//   const { songIndex, isPlaying, setIsPlaying, setSongIndex } = useContext(addAlbumContext);
//   const [isMute, setIsMute] = useState(false);
//   const [volume, setVolume] = useState(0.6);
//   const [trackProgress, setTrackProgress] = useState(0);
//   const [duration, setDuration] = useState(0);
//   const [isDragging, setIsDragging] = useState(false);
//   const [imgError, setImgError] = useState(false);
//   const [isShuffle, setIsShuffle] = useState(false);
//   const [isRepeat, setIsRepeat] = useState(false);
//   const [isExpanded, setIsExpanded] = useState(false);

//   const audioRef    = useRef(null);
//   const intervalRef = useRef();
//   const isPlayingRef  = useRef(isPlaying);
//   const isDraggingRef = useRef(false);

//   useEffect(() => { isPlayingRef.current = isPlaying; }, [isPlaying]);

//   if (!tracks || tracks.length === 0 || songIndex == null || !tracks[songIndex]) return null;
//   const { songName: title, songActors: artist, songThumbnail: image, songUrl: audioSrc } = tracks[songIndex];

//   /* audio init */
//   useEffect(() => {
//     const audio = new Audio();
//     audio.crossOrigin = 'anonymous';
//     audio.volume = volume;
//     audioRef.current = audio;
//     return () => { audio.pause(); audio.src = ''; clearInterval(intervalRef.current); };
//   }, []);

//   useEffect(() => {
//     if (!audioRef.current) return;
//     audioRef.current.volume = volume;
//     audioRef.current.muted  = isMute;
//   }, [volume, isMute]);

//   const startTimer = useCallback(() => {
//     clearInterval(intervalRef.current);
//     intervalRef.current = setInterval(() => {
//       if (!audioRef.current) return;
//       if (audioRef.current.ended) handleNextTrack();
//       else if (!isDraggingRef.current) setTrackProgress(audioRef.current.currentTime);
//     }, 300);
//   }, []);

//   useEffect(() => {
//     if (!audioSrc || !audioRef.current) return;
//     setImgError(false); setTrackProgress(0); setDuration(0);
//     clearInterval(intervalRef.current);
//     const audio = audioRef.current;
//     audio.pause(); audio.src = audioSrc; audio.load();
//     audio.addEventListener('loadedmetadata', () => setDuration(audio.duration || 0));
//     audio.addEventListener('canplay', () => { if (isPlayingRef.current) { audio.play().catch(console.error); startTimer(); } }, { once: true });
//   }, [songIndex, audioSrc]);

//   useEffect(() => {
//     if (!audioRef.current) return;
//     const audio = audioRef.current;
//     if (isPlaying) { if (audio.src && audio.readyState >= 2) { audio.play().catch(console.error); startTimer(); } }
//     else { clearInterval(intervalRef.current); audio.pause(); }
//   }, [isPlaying]);

//   const handleNextTrack = useCallback(() => {
//     if (isRepeat && audioRef.current) { audioRef.current.currentTime = 0; audioRef.current.play().catch(console.error); return; }
//     setSongIndex(isShuffle ? Math.floor(Math.random() * tracks.length) : songIndex < tracks.length - 1 ? songIndex + 1 : 0);
//   }, [isRepeat, isShuffle, songIndex, tracks]);

//   const handlePrevTrack = useCallback(() => {
//     if (trackProgress > 3 && audioRef.current) { audioRef.current.currentTime = 0; setTrackProgress(0); return; }
//     setSongIndex(songIndex > 0 ? songIndex - 1 : tracks.length - 1);
//   }, [trackProgress, songIndex, tracks]);

//   const onScrub   = v => { const t = parseFloat(v); if (audioRef.current) audioRef.current.currentTime = t; setTrackProgress(t); };
//   const onScrubEnd = () => { isDraggingRef.current = false; setIsDragging(false); if (isPlaying) startTimer(); };
//   const formatTime = t => !t || isNaN(t) ? '0:00' : `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;

//   const pct    = duration ? (trackProgress / duration) * 100 : 0;
//   const volPct = (isMute ? 0 : volume) * 100;

//   const sharedProps = {
//     title, artist, image, imgError, setImgError,
//     isPlaying, setIsPlaying,
//     trackProgress, duration, pct, isDragging, setIsDragging, isDraggingRef,
//     isMute, setIsMute, volume, setVolume, volPct,
//     isShuffle, setIsShuffle, isRepeat, setIsRepeat,
//     handlePrevTrack, handleNextTrack,
//     onScrub, onScrubEnd, formatTime,
//     onClose: () => setIsExpanded(false),
//   };

//   return (
//     <>
//       <SliderStyles />

//       <AnimatePresence>
//         {isExpanded && <ExpandedPlayer {...sharedProps} />}
//       </AnimatePresence>

//       {!isExpanded && <DancingGif isPlaying={isPlaying} />}

//       {/* ══════════════════════════════════════
//           MINI BAR
//       ══════════════════════════════════════ */}
//       <motion.div
//         style={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 9999 }}
//         initial={{ y: 100, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//         transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
//       >
//         {/* ── 2px progress strip at very top ── */}
//         <div style={{ height: 2, background: 'rgba(255,255,255,0.07)', position: 'relative', overflow: 'hidden' }}>
//           <motion.div
//             style={{ position: 'absolute', top: 0, left: 0, height: '100%', background: C.gradProgress, borderRadius: 99 }}
//             animate={{ width: `${pct}%` }}
//             transition={{ duration: 0.3, ease: 'linear' }}
//           />
//         </div>

//         {/* glass layer */}
//         <div style={{ position: 'absolute', inset: 0, backdropFilter: 'blur(36px)', WebkitBackdropFilter: 'blur(36px)', zIndex: 0 }} />
//         {image && !imgError && (
//           <img src={image} alt="" aria-hidden
//             style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(50px) saturate(2.2) brightness(0.22)', transform: 'scale(1.5)', opacity: 0.9, zIndex: 0, pointerEvents: 'none' }} />
//         )}
//         <div style={{ position: 'absolute', inset: 0, background: 'rgba(7,9,15,0.68)', zIndex: 0 }} />

//         {/* content */}
//         <div style={{
//           position: 'relative', zIndex: 1,
//           display: 'flex', alignItems: 'center',
//           padding: '8px 12px 8px 10px', gap: 10,
//         }}>
//           {/* thumbnail */}
//           <motion.div onClick={() => setIsExpanded(true)} whileTap={{ scale: 0.88 }}
//             style={{
//               width: 44, height: 44, borderRadius: 10, overflow: 'hidden',
//               flexShrink: 0, cursor: 'pointer',
//               boxShadow: '0 2px 12px rgba(0,0,0,0.55)',
//               border: `1px solid ${C.border}`,
//             }}>
//             {image && !imgError
//               ? <img src={image} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={() => setImgError(true)} />
//               : <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg,#1e3a5f,#312e81)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//                   <span style={{ fontSize: 16 }}>🎵</span>
//                 </div>
//             }
//           </motion.div>

//           {/* info */}
//           <div style={{ flex: 1, minWidth: 0, cursor: 'pointer' }} onClick={() => setIsExpanded(true)}>
//             <p style={{ color: C.textPrimary, fontWeight: 600, fontSize: 13.5, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', lineHeight: 1.3, fontFamily: "'DM Sans',sans-serif" }}>
//               {title}
//             </p>
//             <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 3 }}>
//               <EqBars isPlaying={isPlaying} />
//               <p style={{ color: C.textMuted, fontSize: 11.5, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontFamily: "'DM Sans',sans-serif" }}>
//                 {artist}
//               </p>
//             </div>
//           </div>

//           {/* playback controls */}
//           <div style={{ display: 'flex', alignItems: 'center', gap: 0, flexShrink: 0 }}>
//             <motion.button whileTap={{ scale: 0.72 }} onClick={handlePrevTrack}
//               style={{ width: 34, height: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.6)', background: 'none', border: 'none', cursor: 'pointer' }}>
//               <IoPlayBackSharp size={18} />
//             </motion.button>

//             {/* play/pause */}
//             <motion.button whileTap={{ scale: 0.84 }} onClick={() => setIsPlaying(p => !p)}
//               style={{
//                 width: 40, height: 40, borderRadius: '50%',
//                 background: C.gradPlay, border: 'none', cursor: 'pointer',
//                 display: 'flex', alignItems: 'center', justifyContent: 'center',
//                 color: '#fff', position: 'relative', flexShrink: 0,
//                 boxShadow: isPlaying ? '0 0 0 1px rgba(124,92,252,0.5), 0 4px 18px rgba(124,92,252,0.5)' : '0 3px 12px rgba(0,0,0,0.45)',
//               }}>
//               <AnimatePresence mode="wait">
//                 {isPlaying
//                   ? <motion.span key="pause" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ duration: 0.13, ease: 'backOut' }}>
//                       <FaPause size={13} />
//                     </motion.span>
//                   : <motion.span key="play" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ duration: 0.13, ease: 'backOut' }}>
//                       <IoPlaySharp size={15} style={{ marginLeft: 2 }} />
//                     </motion.span>
//                 }
//               </AnimatePresence>
//               {isPlaying && (
//                 <motion.span style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '1px solid rgba(124,92,252,0.55)' }}
//                   animate={{ scale: [1, 1.65], opacity: [0.55, 0] }}
//                   transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }} />
//               )}
//             </motion.button>

//             <motion.button whileTap={{ scale: 0.72 }} onClick={handleNextTrack}
//               style={{ width: 34, height: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.6)', background: 'none', border: 'none', cursor: 'pointer' }}>
//               <IoPlayForwardSharp size={18} />
//             </motion.button>
//           </div>
//         </div>

//         {/* iOS safe area */}
//         <div style={{ height: 'env(safe-area-inset-bottom,0px)', background: 'rgba(7,9,15,0.8)' }} />
//       </motion.div>
//     </>
//   );
// };

// export default CustomAudioPlayer;