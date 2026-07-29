import React, { useContext, useState } from 'react'
import { ContextAPI } from '../../Pages/Context'
import { updatePassword } from 'firebase/auth'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { TbEyeglass, TbEyeglassOff } from 'react-icons/tb'

const UpdatePassword = () => {
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showNew, setShowNew] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [loading, setLoading] = useState(false)
  const { authUserData } = useContext(ContextAPI)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (newPassword !== confirmPassword) { toast.error("Passwords don't match!"); return }
    if (newPassword.length < 6) { toast.error("Password must be at least 6 characters."); return }
    setLoading(true)
    try {
      await updatePassword(authUserData, newPassword)
      toast.success('Password updated successfully!')
      navigate('/profile')
    } catch (error) {
      const messages = {
        'auth/requires-recent-login': 'Please log out and log back in before changing your password.',
        'auth/weak-password': 'Password must be at least 6 characters.',
      }
      toast.error(messages[error.code] || 'Error updating password.')
    } finally {
      setLoading(false)
    }
  }

  const strength = newPassword.length < 6 ? 'weak' : newPassword.length < 10 ? 'medium' : 'strong'
  const strengthColor = { weak: '#ef4444', medium: '#f59e0b', strong: '#87ceeb' }
  const strengthWidth = { weak: '25%', medium: '60%', strong: '100%' }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500;600&display=swap');
        .upw-card {
          background: #111; border: 1px solid #1e1e1e;
          box-shadow: 0 0 0 1px rgba(135,206,235,0.05), 0 24px 48px rgba(0,0,0,0.5);
          font-family: 'DM Sans', sans-serif;
          width: 100%;
        }
        .upw-title { font-family: 'Bebas Neue', sans-serif; letter-spacing: 0.05em; color: #fff; line-height: 1; }
        .upw-label { font-size: 11px; font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase; color: #666; }
        .upw-input {
          width: 100%; padding: 12px 44px 12px 14px; border-radius: 10px;
          background: #0d0d0d; border: 1px solid #1e1e1e; color: #fff;
          font-family: 'DM Sans', sans-serif; font-size: 14px;
          outline: none; transition: border-color 0.2s; box-sizing: border-box;
          /* Large enough for mobile touch */
          min-height: 46px;
        }
        .upw-input:focus { border-color: #87ceeb; }
        .upw-input::placeholder { color: #333; }
        .eye-btn {
          position: absolute; right: 12px; top: 50%; transform: translateY(-50%);
          background: none; border: none; cursor: pointer; color: #444;
          font-size: 17px; display: flex; align-items: center; transition: color 0.2s;
          /* Larger tap target */
          padding: 8px; min-width: 36px; min-height: 36px; justify-content: center;
          -webkit-tap-highlight-color: transparent;
        }
        .eye-btn:hover { color: #87ceeb; }
        .upw-btn {
          width: 100%; padding: 14px; border-radius: 10px; border: none;
          background: #87ceeb; color: #0a0a0a; font-family: 'DM Sans', sans-serif;
          font-weight: 700; font-size: 13px; letter-spacing: 0.08em; text-transform: uppercase;
          cursor: pointer; transition: all 0.2s;
          /* Good touch target */
          min-height: 48px;
        }
        .upw-btn:hover:not(:disabled) { background: #a8ddf0; transform: translateY(-1px); box-shadow: 0 8px 24px rgba(135,206,235,0.25); }
        .upw-btn:disabled { opacity: 0.5; cursor: not-allowed; }
        .divider { height: 1px; background: linear-gradient(90deg, transparent, #1e1e1e, transparent); margin: 18px 0; }
        .progress-bar { height: 3px; border-radius: 2px; background: #1a1a1a; overflow: hidden; margin-top: 6px; }
        .progress-fill { height: 100%; border-radius: 2px; transition: width 0.3s, background 0.3s; }
        @keyframes slideUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
        .slide-up { animation: slideUp 0.35s ease forwards; }
      `}</style>

      <div className="upw-card slide-up rounded-2xl" style={{ maxWidth: 440, padding: 'clamp(20px, 5vw, 32px)' }}>
        <div style={{ marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <div style={{ width: '22px', height: '3px', background: '#87ceeb', borderRadius: '2px' }} />
            <span style={{ fontSize: '11px', letterSpacing: '0.14em', color: '#87ceeb', textTransform: 'uppercase', fontWeight: 600 }}>Security</span>
          </div>
          <h2 className="upw-title" style={{ fontSize: 'clamp(26px, 6vw, 34px)' }}>Update Password</h2>
          <p style={{ color: '#555', fontSize: '13px', marginTop: '6px' }}>Choose a strong, unique password.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '16px' }}>
            <label className="upw-label" style={{ display: 'block', marginBottom: '8px' }}>New Password</label>
            <div style={{ position: 'relative' }}>
              <input
                type={showNew ? 'text' : 'password'}
                className="upw-input"
                placeholder="Min. 6 characters"
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
                required
              />
              <button type="button" className="eye-btn" onClick={() => setShowNew(!showNew)}>
                {showNew ? <TbEyeglass /> : <TbEyeglassOff />}
              </button>
            </div>
            {newPassword && (
              <>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: strengthWidth[strength], background: strengthColor[strength] }} />
                </div>
                <p style={{ fontSize: '11px', color: strengthColor[strength], marginTop: '4px', textTransform: 'capitalize' }}>
                  {strength} password
                </p>
              </>
            )}
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label className="upw-label" style={{ display: 'block', marginBottom: '8px' }}>Confirm New Password</label>
            <div style={{ position: 'relative' }}>
              <input
                type={showConfirm ? 'text' : 'password'}
                className="upw-input"
                placeholder="Re-enter new password"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                required
                style={{ borderColor: confirmPassword && confirmPassword !== newPassword ? '#ef4444' : undefined }}
              />
              <button type="button" className="eye-btn" onClick={() => setShowConfirm(!showConfirm)}>
                {showConfirm ? <TbEyeglass /> : <TbEyeglassOff />}
              </button>
            </div>
            {confirmPassword && confirmPassword !== newPassword && (
              <p style={{ fontSize: '11px', color: '#ef4444', marginTop: '5px' }}>Passwords don't match</p>
            )}
          </div>

          <div className="divider" />
          <button type="submit" className="upw-btn" disabled={loading}>
            {loading ? 'Updating...' : 'Update Password →'}
          </button>
        </form>
      </div>
    </>
  )
}

export default UpdatePassword