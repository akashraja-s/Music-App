import React from 'react'

const ScrollBackground = () => {
  return (
    <div
      aria-hidden="true"
      style={{ pointerEvents: 'none', position: 'fixed', inset: 0, zIndex: -10, overflow: 'hidden' }}
    >
      <div
        style={{
          position: 'absolute',
          top: '-10rem',
          left: '-10rem',
          width: '24rem',
          height: '24rem',
          borderRadius: '9999px',
          background: 'rgba(147, 51, 234, 0.15)',
          filter: 'blur(64px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '33%',
          right: '-10rem',
          width: '24rem',
          height: '24rem',
          borderRadius: '9999px',
          background: 'rgba(59, 130, 246, 0.15)',
          filter: 'blur(64px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-10rem',
          left: '33%',
          width: '24rem',
          height: '24rem',
          borderRadius: '9999px',
          background: 'rgba(99, 102, 241, 0.15)',
          filter: 'blur(64px)',
        }}
      />
    </div>
  )
}

export default ScrollBackground