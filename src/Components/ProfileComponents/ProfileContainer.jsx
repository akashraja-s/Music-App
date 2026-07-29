import React from 'react'
import ProfileSideBar from './ProfileSideBar'
import { Outlet } from 'react-router-dom'
import { motion } from 'framer-motion'

const ProfileContainer = () => {
  return (
    <section
      className='relative w-full flex overflow-hidden'
      style={{
        height: '100dvh', // dvh handles mobile browser chrome correctly
        background: 'linear-gradient(160deg, #0a0a0a 0%, #0d0d0d 50%, #0a0a0a 100%)',
        fontFamily: "'DM Sans', sans-serif",
        flexDirection: 'column', // mobile: stack vertically
      }}
    >
      {/* Top accent line */}
      <div
        className='absolute top-0 left-0 right-0 h-[2px] z-10'
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(135,206,235,0.45), transparent)'
        }}
      />

      {/* Ambient orb — top left */}
      <motion.div
        className='absolute top-[-80px] left-[-60px] w-[320px] h-[320px] rounded-full pointer-events-none'
        style={{
          background: 'radial-gradient(circle, rgba(135,206,235,0.06) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
        animate={{ x: [0, 18, 0], y: [0, 12, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Ambient orb — bottom right */}
      <motion.div
        className='absolute bottom-[-60px] right-[-40px] w-[260px] h-[260px] rounded-full pointer-events-none'
        style={{
          background: 'radial-gradient(circle, rgba(135,206,235,0.04) 0%, transparent 70%)',
          filter: 'blur(50px)',
        }}
        animate={{ x: [0, -14, 0], y: [0, -10, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />

      {/* Dot grid texture */}
      <div
        className='absolute inset-0 pointer-events-none'
        style={{
          backgroundImage: 'radial-gradient(rgba(135,206,235,0.06) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          opacity: 0.6,
        }}
      />

      {/* ── Desktop layout: sidebar left + content right ── */}
      <div className='hidden md:flex w-full h-full relative'>
        <ProfileSideBar />

        {/* Vertical separator */}
        <div
          className='absolute top-0 bottom-0 pointer-events-none'
          style={{
            left: '16%',
            width: '1px',
            background: 'linear-gradient(180deg, rgba(135,206,235,0.18) 0%, rgba(135,206,235,0.06) 60%, transparent 100%)',
          }}
        />

        <motion.article
          className='relative flex-1 flex justify-center items-center p-6 overflow-y-auto'
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut', delay: 0.1 }}
        >
          <Outlet />
        </motion.article>
      </div>

      {/* ── Mobile layout: content top + bottom nav bar ── */}
      <div className='flex md:hidden flex-col w-full h-full'>
        {/* Scrollable content area — padded so it doesn't go behind bottom nav */}
        <motion.article
          className='relative flex-1 flex justify-center items-start overflow-y-auto'
          style={{ padding: '16px 16px 100px' }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          <Outlet />
        </motion.article>

        {/* Mobile bottom nav bar */}
        <ProfileSideBar mobile />
      </div>
    </section>
  )
}

export default ProfileContainer