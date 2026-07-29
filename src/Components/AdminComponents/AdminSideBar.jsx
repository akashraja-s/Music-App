import React from 'react'
import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'

const NAV_ITEMS = [
  { to: '/addAlbum', label: 'Add Album', icon: '💿' },
]

const AdminSideBar = () => {
  return (
    <motion.section
      initial={{ x: -40, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className='w-[16%] h-full flex flex-col items-center pt-10 gap-4'
      style={{
        background: 'rgba(15,23,42,0.6)',
        borderRight: '1px solid rgba(59,130,246,0.15)',
        backdropFilter: 'blur(16px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top glow line */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(59,130,246,0.5), transparent)',
        pointerEvents: 'none',
      }} />

      {/* Ambient glow — static, no animation */}
      <div style={{
        position: 'absolute',
        top: 30, left: '50%',
        transform: 'translateX(-50%)',
        width: 100, height: 100,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)',
        filter: 'blur(16px)',
        pointerEvents: 'none',
      }} />

      {/* Admin label */}
      <motion.p
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.35 }}
        className='text-xs font-bold tracking-[0.3em] uppercase mb-4'
        style={{ color: 'rgba(96,165,250,0.55)' }}
      >
        Admin Panel
      </motion.p>

      {/* Nav items */}
      {NAV_ITEMS.map((item, i) => (
        <motion.div
          key={item.to}
          initial={{ x: -16, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.15 + i * 0.08, duration: 0.35 }}
          className='w-[80%]'
        >
          <NavLink
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-2 w-full py-2.5 px-4 rounded-lg font-semibold text-sm transition-all duration-200 ${
                isActive
                  ? 'text-white'
                  : 'text-blue-400/60 hover:text-blue-300 hover:bg-blue-500/10'
              }`
            }
            style={({ isActive }) => isActive ? {
              background: 'linear-gradient(135deg, rgba(37,99,235,0.5) 0%, rgba(59,130,246,0.35) 100%)',
              border: '1px solid rgba(96,165,250,0.35)',
              boxShadow: '0 4px 16px rgba(37,99,235,0.25)',
            } : {
              border: '1px solid rgba(59,130,246,0.15)',
            }}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        </motion.div>
      ))}
    </motion.section>
  )
}

export default AdminSideBar