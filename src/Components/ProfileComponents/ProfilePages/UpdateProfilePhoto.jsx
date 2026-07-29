import React, { useContext, useState } from 'react'
import { ContextAPI } from '../../Pages/Context'
import { updateProfile } from 'firebase/auth'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { doc, updateDoc } from 'firebase/firestore'
import { __DB } from '../../../Backend/Firebase'

const UpdateProfilePhoto = () => {
  const [photo, setPhoto] = useState(null)
  const [photoPreview, setPhotoPreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [dragOver, setDragOver] = useState(false)
  const { authUserData } = useContext(ContextAPI)
  const navigate = useNavigate()

  const handleFile = (file) => {
    if (!file || !file.type.startsWith('image/')) { toast.error("Please select an image file."); return }
    setPhoto(file)
    setPhotoPreview(URL.createObjectURL(file))
  }

  const handleChange = (e) => handleFile(e.target.files[0])
  const handleDrop = (e) => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]) }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!photo) { toast.error("Please select a photo first."); return }
    setLoading(true)
    try {
      const formdata = new FormData()
      formdata.append("file", photo)
      formdata.append("upload_preset", "musicWebsite")
      formdata.append("cloud_name", "dhqptvxqy")

      const res = await fetch("https://api.cloudinary.com/v1_1/dhqptvxqy/upload", { method: "POST", body: formdata })
      const data = await res.json()

      await updateProfile(authUserData, { photoURL: data.secure_url })
      await updateDoc(doc(__DB, "user_Profile", authUserData.uid), { photoURL: data.secure_url })

      toast.success("Profile photo updated!")
      navigate('/profile')
    } catch {
      toast.error("Upload failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const currentPhoto = photoPreview || authUserData?.photoURL

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500;600&display=swap');
        .uph-card {
          background: #111; border: 1px solid #1e1e1e;
          box-shadow: 0 0 0 1px rgba(135,206,235,0.05), 0 24px 48px rgba(0,0,0,0.5);
          font-family: 'DM Sans', sans-serif;
          width: 100%;
        }
        .uph-title { font-family: 'Bebas Neue', sans-serif; letter-spacing: 0.05em; color: #fff; line-height: 1; }
        .avatar-ring {
          width: 88px; height: 88px; border-radius: 50%;
          border: 2px solid rgba(135,206,235,0.3);
          box-shadow: 0 0 0 6px rgba(135,206,235,0.06), 0 8px 24px rgba(0,0,0,0.4);
          object-fit: cover; display: block; margin: 0 auto;
          transition: box-shadow 0.3s;
        }
        @media (min-width: 480px) { .avatar-ring { width: 100px; height: 100px; } }
        .avatar-ring.new { border-color: #87ceeb; box-shadow: 0 0 0 6px rgba(135,206,235,0.12), 0 0 20px rgba(135,206,235,0.2); }
        .drop-zone {
          border: 1.5px dashed #2a2a2a; border-radius: 12px; padding: 24px 16px;
          text-align: center; cursor: pointer; transition: all 0.2s;
          background: #0d0d0d;
        }
        .drop-zone:hover, .drop-zone.drag-over { border-color: #87ceeb; background: rgba(135,206,235,0.04); }
        .drop-zone input { display: none; }
        .drop-icon { font-size: 26px; margin-bottom: 10px; }
        .uph-btn {
          width: 100%; padding: 13px; border-radius: 10px; border: none;
          background: #87ceeb; color: #0a0a0a; font-family: 'DM Sans', sans-serif;
          font-weight: 700; font-size: 13px; letter-spacing: 0.08em; text-transform: uppercase;
          cursor: pointer; transition: all 0.2s;
        }
        .uph-btn:hover:not(:disabled) { background: #a8ddf0; transform: translateY(-1px); box-shadow: 0 8px 24px rgba(135,206,235,0.25); }
        .uph-btn:disabled { opacity: 0.5; cursor: not-allowed; }
        .uph-btn-ghost {
          width: 100%; padding: 12px; border-radius: 10px;
          border: 1px solid #2a2a2a; background: transparent;
          color: rgba(255,255,255,0.4); font-family: 'DM Sans', sans-serif;
          font-size: 13px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase;
          cursor: pointer; transition: all 0.2s;
        }
        .uph-btn-ghost:hover { border-color: #444; color: rgba(255,255,255,0.7); background: rgba(255,255,255,0.03); }
        .divider { height: 1px; background: linear-gradient(90deg, transparent, #1e1e1e, transparent); margin: 18px 0; }
        .preview-label { font-size: 11px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: #87ceeb; text-align: center; margin-top: 10px; }
        @keyframes slideUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
        .slide-up { animation: slideUp 0.35s ease forwards; }
      `}</style>

      <div className="uph-card slide-up rounded-2xl" style={{ maxWidth: 400, padding: 'clamp(20px, 5vw, 32px)' }}>
        <div style={{ marginBottom: '22px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <div style={{ width: '22px', height: '3px', background: '#87ceeb', borderRadius: '2px' }} />
            <span style={{ fontSize: '11px', letterSpacing: '0.14em', color: '#87ceeb', textTransform: 'uppercase', fontWeight: 600 }}>Appearance</span>
          </div>
          <h2 className="uph-title" style={{ fontSize: 'clamp(26px, 6vw, 34px)' }}>Update Photo</h2>
        </div>

        {/* Avatar preview */}
        <div style={{ marginBottom: '22px' }}>
          <img src={currentPhoto} alt="Preview" className={`avatar-ring${photoPreview ? ' new' : ''}`} />
          <p className="preview-label">{photoPreview ? 'New Photo Preview' : 'Current Photo'}</p>
        </div>

        <form onSubmit={handleSubmit}>
          <label
            className={`drop-zone${dragOver ? ' drag-over' : ''}`}
            onDragOver={e => { e.preventDefault(); setDragOver(true) }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            style={{ display: 'block', marginBottom: '18px' }}
          >
            <input type="file" accept="image/*" onChange={handleChange} />
            <div className="drop-icon">📷</div>
            <p style={{ color: '#555', fontSize: '13px', marginBottom: '4px' }}>
              {photo ? <span style={{ color: '#87ceeb' }}>{photo.name}</span> : 'Drop image here or tap to browse'}
            </p>
            <p style={{ color: '#333', fontSize: '11px' }}>PNG, JPG, WEBP up to 10MB</p>
          </label>

          <div className="divider" />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <button type="submit" className="uph-btn" disabled={loading || !photo}>
              {loading ? 'Uploading...' : 'Upload Photo →'}
            </button>
            {photoPreview && (
              <button type="button" className="uph-btn-ghost" onClick={() => { setPhoto(null); setPhotoPreview(null) }}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </>
  )
}

export default UpdateProfilePhoto