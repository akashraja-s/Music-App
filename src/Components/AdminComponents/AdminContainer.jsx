import React from 'react'
import { motion } from 'framer-motion'
import AdminSideBar from './AdminSideBar'
import AddSongs from './AddSongs'
import AddAlbum from './AddAlbum'

const AdminContainer = () => {
  return (
    <section className='w-full h-[90vh] bg-primary flex' style={{ position: 'relative', overflow: 'hidden' }}>

      {/* Ambient background blobs — purely decorative */}
      <div style={{
        position: 'absolute', top: '-10%', right: '20%',
        width: 400, height: 400, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(245,158,11,0.05) 0%, transparent 70%)',
        filter: 'blur(40px)', pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '-10%', left: '30%',
        width: 300, height: 300, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(56,189,248,0.04) 0%, transparent 70%)',
        filter: 'blur(40px)', pointerEvents: 'none',
      }} />

      <AdminSideBar />

      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className='w-[84%] h-full flex py-16 gap-16 overflow-y-scroll flex-col items-center'
        style={{ scrollbarWidth: 'none' }}
      >
        {/* Staggered entry for children */}
        {[<AddAlbum key="album" />, <AddSongs key="songs" />].map((child, i) => (
          <motion.div
            key={i}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 + i * 0.15, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ width: '100%', display: 'flex', justifyContent: 'center' }}
          >
            {child}
          </motion.div>
        ))}
      </motion.section>
    </section>
  )
}

export default AdminContainer