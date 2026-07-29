import React, { useContext } from "react";
import { FaEdit } from "react-icons/fa";
import { TbPhotoEdit } from "react-icons/tb";
import { NavLink } from "react-router-dom";
import { ContextAPI } from "../../Pages/Context";

const FIELDS = [
  { label: "Full Name",       key: "fullName"  },
  { label: "Age",             key: "age"       },
  { label: "Date of Birth",   key: "dob"       },
  { label: "State",           key: "state"     },
  { label: "City",            key: "city"      },
  { label: "Native Language", key: "language"  },
]

const Profile = () => {
  const { authUserData, authProfileData } = useContext(ContextAPI)

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600&display=swap');

        .profile-card {
          background: #111; border: 1px solid #1e1e1e;
          box-shadow: 0 0 0 1px rgba(135,206,235,0.05), 0 32px 64px rgba(0,0,0,0.5);
          font-family: 'DM Sans', sans-serif;
          width: 100%;
        }

        .profile-header {
          background: linear-gradient(135deg, #0d1e2b 0%, #0a1520 100%);
          border-bottom: 1px solid rgba(135,206,235,0.1);
          position: relative; overflow: hidden;
        }
        .profile-header::before {
          content: ''; position: absolute; inset: 0;
          background: radial-gradient(ellipse 70% 80% at 10% 50%, rgba(135,206,235,0.07) 0%, transparent 65%);
          pointer-events: none;
        }

        .profile-avatar-wrap { position: relative; flex-shrink: 0; }
        .profile-avatar {
          width: 80px; height: 80px; border-radius: 50%;
          object-fit: cover; border: 2px solid rgba(135,206,235,0.3);
          box-shadow: 0 0 0 4px rgba(135,206,235,0.08), 0 8px 24px rgba(0,0,0,0.4);
        }
        @media (min-width: 768px) {
          .profile-avatar { width: 88px; height: 88px; }
        }
        .photo-edit-btn {
          position: absolute; bottom: 0; right: 0;
          width: 24px; height: 24px; border-radius: 50%;
          background: #87ceeb; color: #0a0a0a;
          display: flex; align-items: center; justify-content: center;
          font-size: 12px; border: 2px solid #111;
          transition: transform 0.2s, background 0.2s; text-decoration: none;
        }
        .photo-edit-btn:hover { transform: scale(1.15); background: #a8ddf0; }

        .profile-name { font-family: 'Bebas Neue', sans-serif; letter-spacing: 0.05em; color: #fff; line-height: 1; }
        .profile-email { color: rgba(135,206,235,0.6); font-size: 12px; margin-top: 3px; word-break: break-all; }

        .edit-btn {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 7px 14px; border-radius: 8px;
          border: 1px solid rgba(135,206,235,0.2); background: rgba(135,206,235,0.06);
          color: #87ceeb; font-size: 12px; font-weight: 600; letter-spacing: 0.06em;
          text-transform: uppercase; text-decoration: none; transition: all 0.2s;
          font-family: 'DM Sans', sans-serif; white-space: nowrap;
        }
        .edit-btn:hover {
          background: rgba(135,206,235,0.14); border-color: rgba(135,206,235,0.45);
          color: #fff; transform: translateY(-1px);
        }

        .field-tile {
          background: #0d0d0d; border: 1px solid #1e1e1e;
          border-radius: 10px; padding: 12px 14px; transition: border-color 0.2s;
        }
        .field-tile:hover { border-color: rgba(135,206,235,0.2); }
        .field-tile-label { font-size: 10px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: #87ceeb; margin-bottom: 4px; }
        .field-tile-value { font-size: 13px; font-weight: 500; color: #fff; }
        .field-tile-empty { font-size: 13px; color: #444; font-style: italic; }

        .admin-badge {
          display: inline-flex; align-items: center; gap: 5px;
          padding: 3px 10px; border-radius: 20px;
          background: rgba(59,130,246,0.1); border: 1px solid rgba(96,165,250,0.25);
          color: #93c5fd; font-size: 10px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase;
        }
        .admin-dot { width: 5px; height: 5px; border-radius: 50%; background: #3b82f6; box-shadow: 0 0 5px rgba(59,130,246,0.7); flex-shrink: 0; }

        .fields-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 10px;
        }
        @media (min-width: 480px) {
          .fields-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @keyframes slideUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
        .slide-up { animation: slideUp 0.4s ease forwards; }
      `}</style>

      <div className="profile-card slide-up rounded-2xl overflow-hidden" style={{ maxWidth: 640 }}>

        {/* Header */}
        <div className="profile-header" style={{ padding: '20px 20px 18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, position: 'relative', zIndex: 1, flexWrap: 'wrap' }}>

            <div className="profile-avatar-wrap">
              <img
                src={authUserData?.photoURL || "/default-profile.png"}
                alt="Profile"
                className="profile-avatar"
              />
              <NavLink to="/profile/updatedProfilePhoto" className="photo-edit-btn">
                <TbPhotoEdit />
              </NavLink>
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
                <h2 className="profile-name" style={{ fontSize: 'clamp(22px, 5vw, 30px)' }}>
                  {authUserData?.displayName || "Unknown User"}
                </h2>
                {authProfileData?.isAdmin && (
                  <span className="admin-badge">
                    <span className="admin-dot" />
                    Admin
                  </span>
                )}
              </div>
              <p className="profile-email">{authUserData?.email}</p>
            </div>

            <NavLink to="/profile/updatedProfile" className="edit-btn">
              <FaEdit size={11} />
              Edit
            </NavLink>
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: '20px', background: '#0f0f0f' }}>
          {authProfileData ? (
            <div className="fields-grid">
              {FIELDS.map(({ label, key }) => (
                <div key={key} className="field-tile">
                  <p className="field-tile-label">{label}</p>
                  {authProfileData[key]
                    ? <p className="field-tile-value">{authProfileData[key]}</p>
                    : <p className="field-tile-empty">Not provided</p>
                  }
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '32px 16px' }}>
              <img
                src="https://res.cloudinary.com/dhqptvxqy/image/upload/v1743492112/Profile404_pi2a4y.png"
                alt="Profile data not found"
                style={{ width: 100, margin: '0 auto 14px', opacity: 0.6, display: 'block' }}
              />
              <p style={{ color: '#555', fontSize: '13px' }}>No profile data yet</p>
              <NavLink to="/profile/updatedProfile" className="edit-btn" style={{ display: 'inline-flex', marginTop: 14 }}>
                Complete Your Profile
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default Profile