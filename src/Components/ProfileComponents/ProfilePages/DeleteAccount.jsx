import { deleteUser } from 'firebase/auth'
import React, { useContext, useState } from 'react'
import toast from 'react-hot-toast'
import { ContextAPI } from '../../Pages/Context'
import { useNavigate } from 'react-router-dom'

const DeleteAccount = () => {
  const { authUserData } = useContext(ContextAPI)
  const [confirming, setConfirming] = useState(false)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleDelete = async () => {
    if (!authUserData) return
    setLoading(true)
    try {
      await deleteUser(authUserData)
      toast.success("Account deleted. We'll miss you!")
      navigate('/')
    } catch (error) {
      if (error.code === 'auth/requires-recent-login') {
        toast.error('Please log out and log back in before deleting your account.')
      } else {
        toast.error('Failed to delete account. Try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500;600&display=swap');
        .delete-card {
          background: #111;
          border: 1px solid #1e1e1e;
          box-shadow: 0 0 0 1px rgba(239,68,68,0.06), 0 24px 48px rgba(0,0,0,0.5);
          width: 100%;
        }
        .del-label {
          font-size: 11px; font-weight: 500; letter-spacing: 0.14em;
          text-transform: uppercase; color: #ef4444; font-family: 'DM Sans', sans-serif;
        }
        .del-title { font-family: 'Bebas Neue', sans-serif; letter-spacing: 0.05em; color: #fff; line-height: 1; }
        .del-btn-cancel {
          flex: 1; padding: 12px; border-radius: 10px; border: 1px solid #2a2a2a;
          background: transparent; color: rgba(255,255,255,0.5); font-family: 'DM Sans', sans-serif;
          font-size: 13px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase;
          cursor: pointer; transition: all 0.2s; min-height: 46px;
          -webkit-tap-highlight-color: transparent;
        }
        .del-btn-cancel:hover { border-color: #444; color: #fff; background: rgba(255,255,255,0.04); }
        .del-btn-confirm {
          flex: 1; padding: 12px; border-radius: 10px; border: 1px solid rgba(239,68,68,0.4);
          background: rgba(239,68,68,0.12); color: #fca5a5; font-family: 'DM Sans', sans-serif;
          font-size: 13px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase;
          cursor: pointer; transition: all 0.2s; min-height: 46px;
          -webkit-tap-highlight-color: transparent;
        }
        .del-btn-confirm:hover:not(:disabled) {
          background: rgba(239,68,68,0.22); border-color: rgba(239,68,68,0.7);
          color: #fff; box-shadow: 0 4px 20px rgba(239,68,68,0.2); transform: translateY(-1px);
        }
        .del-btn-confirm:disabled { opacity: 0.5; cursor: not-allowed; }
        .del-btn-trigger {
          width: 100%; padding: 13px; border-radius: 10px; border: 1px solid rgba(239,68,68,0.25);
          background: rgba(239,68,68,0.08); color: #fca5a5; font-family: 'DM Sans', sans-serif;
          font-size: 13px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase;
          cursor: pointer; transition: all 0.2s; min-height: 48px;
          -webkit-tap-highlight-color: transparent;
        }
        .del-btn-trigger:hover {
          background: rgba(239,68,68,0.15); border-color: rgba(239,68,68,0.5); color: #fff;
          transform: translateY(-1px); box-shadow: 0 4px 20px rgba(239,68,68,0.15);
        }
        .warning-box {
          background: rgba(239,68,68,0.05); border: 1px solid rgba(239,68,68,0.12);
          border-radius: 10px; padding: 14px 16px;
        }
        .divider { height: 1px; background: linear-gradient(90deg, transparent, #1e1e1e, transparent); margin: 18px 0; }
        @keyframes slideUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
        .slide-up { animation: slideUp 0.35s ease forwards; }
      `}</style>

      <div className="delete-card slide-up rounded-2xl" style={{ maxWidth: 440, padding: 'clamp(20px, 5vw, 32px)', fontFamily: "'DM Sans', sans-serif" }}>
        <div style={{ marginBottom: '22px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <div style={{ width: '20px', height: '3px', background: '#ef4444', borderRadius: '2px' }} />
            <span className="del-label">Danger Zone</span>
          </div>
          <h2 className="del-title" style={{ fontSize: 'clamp(26px, 6vw, 34px)' }}>Delete Account</h2>
          <p style={{ color: '#555', fontSize: '13px', marginTop: '6px', lineHeight: 1.6 }}>
            This action is permanent and cannot be undone.
          </p>
        </div>

        <div className="warning-box" style={{ marginBottom: '18px' }}>
          <p style={{ fontSize: '12px', color: '#888', lineHeight: 1.7, margin: 0 }}>
            <span style={{ color: '#fca5a5', fontWeight: 600 }}>You will lose:</span> your account, profile data, saved preferences, and all associated content. There is no way to recover this information.
          </p>
        </div>

        <div className="divider" />

        {!confirming ? (
          <button className="del-btn-trigger" onClick={() => setConfirming(true)}>
            Delete My Account
          </button>
        ) : (
          <div className="slide-up">
            <p style={{ fontSize: '13px', color: '#888', marginBottom: '16px', textAlign: 'center' }}>
              Are you absolutely sure? This cannot be undone.
            </p>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button className="del-btn-cancel" onClick={() => setConfirming(false)}>Cancel</button>
              <button className="del-btn-confirm" onClick={handleDelete} disabled={loading}>
                {loading ? 'Deleting...' : 'Yes, Delete'}
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  )
}

export default DeleteAccount