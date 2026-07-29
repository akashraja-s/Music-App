import React, { createContext, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export const addAlbumContext = createContext()

/* ── Animated "Now Playing" toast ── */
const NowPlayingToast = ({ track, visible }) => (
  <AnimatePresence>
    {visible && track && (
      <motion.div
        key={track.songName}
        initial={{ y: 60, opacity: 0, scale: 0.9 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 30, opacity: 0, scale: 0.92 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'fixed',
          bottom: '110px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '10px 16px',
          borderRadius: '999px',
          background: 'linear-gradient(135deg, rgba(8,16,32,0.97), rgba(12,22,48,0.97))',
          border: '1px solid rgba(56,189,248,0.2)',
          boxShadow: '0 8px 32px rgba(56,189,248,0.15), 0 2px 8px rgba(0,0,0,0.6)',
          backdropFilter: 'blur(16px)',
          whiteSpace: 'nowrap',
        }}
      >
        {/* EQ bars */}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '2px', height: '16px' }}>
          {[0.6, 1, 0.5, 0.85, 0.7].map((h, i) => (
            <motion.span
              key={i}
              style={{
                width: '3px',
                height: '16px',
                borderRadius: '999px',
                background: 'linear-gradient(to top, #38bdf8, #818cf8)',
                transformOrigin: 'bottom',
              }}
              animate={{ scaleY: [h, 1, h * 0.3, 0.85, h] }}
              transition={{ duration: 0.75, repeat: Infinity, delay: i * 0.1, ease: 'easeInOut' }}
            />
          ))}
        </div>

        {/* Thumbnail */}
        {track.songThumbnail && (
          <motion.img
            src={track.songThumbnail}
            alt={track.songName}
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '6px',
              objectFit: 'cover',
              boxShadow: '0 0 10px rgba(56,189,248,0.3)',
            }}
          />
        )}

        {/* Text */}
        <div style={{ minWidth: 0 }}>
          <motion.p
            initial={{ x: -8, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.15 }}
            style={{ color: 'white', fontSize: '12px', fontWeight: 600, margin: 0 }}
          >
            {track.songName}
          </motion.p>
          <motion.p
            initial={{ x: -8, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            style={{ color: 'rgba(56,189,248,0.6)', fontSize: '10px', margin: 0 }}
          >
            {track.songActors}
          </motion.p>
        </div>

        {/* Pulsing live dot */}
        <motion.span
          animate={{ opacity: [1, 0.3, 1], scale: [1, 0.7, 1] }}
          transition={{ duration: 1.2, repeat: Infinity }}
          style={{
            width: '7px',
            height: '7px',
            borderRadius: '50%',
            background: '#38bdf8',
            flexShrink: 0,
          }}
        />
      </motion.div>
    )}
  </AnimatePresence>
)

/* ── Main Context (your original code, untouched) ── */
const SongContext = (props) => {
  const audioRef = useRef(null)
  const [songIndex, setSongIndex] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [audioPlayerData, setAudioPlayerData] = useState([])

  // Toast state — only addition to your original logic
  const [toastTrack, setToastTrack] = useState(null)
  const [showToast, setShowToast] = useState(false)
  const toastTimer = useRef(null)

  const triggerToast = (track) => {
    setToastTrack(track)
    setShowToast(true)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setShowToast(false), 3000)
  }

  // ── YOUR ORIGINAL playPlaylist, unchanged ──
  const playPlaylist = (playlist, startIndex = 0) => {
    setAudioPlayerData(playlist)
    setSongIndex(startIndex)
    setIsPlaying(true)
    if (audioRef.current) {
      audioRef.current.src = playlist[startIndex].songUrl
      audioRef.current.play()
    }
    triggerToast(playlist[startIndex]) // show toast on play
  }

  // ── YOUR ORIGINAL handleEnded, unchanged ──
  const handleEnded = () => {
    if (audioPlayerData && audioPlayerData.length > 0) {
      const nextIndex = songIndex + 1
      if (nextIndex < audioPlayerData.length) {
        setSongIndex(nextIndex)
        if (audioRef.current) {
          audioRef.current.src = audioPlayerData[nextIndex].songUrl
          audioRef.current.play()
        }
        triggerToast(audioPlayerData[nextIndex]) // show toast on auto-advance
      } else {
        setIsPlaying(false)
        setSongIndex(null)
      }
    } else {
      console.error('audioPlayerData is empty or not defined.')
    }
  }

  return (
    <addAlbumContext.Provider
      value={{
        songIndex,
        setSongIndex,
        isPlaying,
        setIsPlaying,
        audioPlayerData,
        setAudioPlayerData,
        playPlaylist,
      }}
    >
      {props.children}

      {/* Animated toast — renders above everything */}
      <NowPlayingToast track={toastTrack} visible={showToast} />

      {/* YOUR ORIGINAL audio element, unchanged */}
      <audio
        ref={audioRef}
        onEnded={handleEnded}
        style={{ display: 'none' }}
      />
    </addAlbumContext.Provider>
  )
}

export default SongContext