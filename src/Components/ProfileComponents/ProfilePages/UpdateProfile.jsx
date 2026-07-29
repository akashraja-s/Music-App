import React, { useContext, useState } from "react";
import { ContextAPI } from "../../Pages/Context";
import { doc, setDoc } from "firebase/firestore";
import { __DB } from "../../../Backend/Firebase";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const FIELDS = [
  { id: "fullName",  label: "Full Name",       type: "text",  placeholder: "Akash Raja"  },
  { id: "age",       label: "Age",             type: "tel",   placeholder: "20"           },
  { id: "dob",       label: "Date of Birth",   type: "date",  placeholder: ""             },
  { id: "state",     label: "State",           type: "text",  placeholder: "Tamil Nadu"   },
  { id: "city",      label: "City",            type: "text",  placeholder: "Tiruttani"    },
  { id: "language",  label: "Native Language", type: "text",  placeholder: "Tamil"        },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 16 } },
};

const UpdateProfile = () => {
  const initialProfileData = { fullName: "", age: "", dob: "", city: "", state: "", language: "" };
  const [profileData, setProfileData] = useState(initialProfileData);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(null);
  const { authUserData } = useContext(ContextAPI);
  const navigate = useNavigate();

  const { displayName, email, uid, photoURL } = authUserData || {};

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!uid) { toast.error("User not found."); return; }
    setLoading(true);
    try {
      await setDoc(doc(__DB, "user_Profile", uid), { displayName, email, photoURL, ...profileData });
      toast.success("Profile updated successfully!");
      setProfileData(initialProfileData);
      navigate("/profile");
    } catch {
      toast.error("Failed to update profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700&display=swap');

        .upp-input {
          width: 100%; padding: 11px 14px; border-radius: 10px;
          background: #0a0a0a; border: 1px solid #1c1c1c; color: #e8e8e8;
          font-family: 'DM Sans', sans-serif; font-size: 13.5px;
          outline: none; transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
          box-sizing: border-box;
        }
        .upp-input:hover { border-color: #2a2a2a; background: #0c0c0c; }
        .upp-input:focus {
          border-color: rgba(135,206,235,0.55);
          box-shadow: 0 0 0 3px rgba(135,206,235,0.07), 0 0 12px rgba(135,206,235,0.08);
          background: #0d0d0d;
        }
        .upp-input::placeholder { color: #2a2a2a; }
        .upp-input[type="date"]::-webkit-calendar-picker-indicator {
          filter: invert(0.35) sepia(1) saturate(0.5) hue-rotate(170deg);
          cursor: pointer; opacity: 0.6;
        }
        .upp-input[type="date"]::-webkit-calendar-picker-indicator:hover { opacity: 1; }

        /* Responsive grid: 1 col mobile, 2 col 480px+ */
        .upp-fields-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 14px;
        }
        @media (min-width: 480px) {
          .upp-fields-grid { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-full rounded-2xl relative overflow-hidden"
        style={{
          maxWidth: 640,
          padding: 'clamp(20px, 5vw, 32px)',
          background: 'linear-gradient(160deg, #111 0%, #0e0e0e 100%)',
          border: '1px solid #1c1c1c',
          boxShadow: '0 0 0 1px rgba(135,206,235,0.04), 0 24px 60px rgba(0,0,0,0.6)',
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        {/* Inner top glow */}
        <div className="absolute top-0 left-0 right-0 h-[1px]"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(135,206,235,0.3), transparent)' }} />

        {/* Ambient orb */}
        <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(135,206,235,0.05) 0%, transparent 70%)', filter: 'blur(30px)' }} />

        {/* Header */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <div style={{ width: 22, height: 3, background: '#87ceeb', borderRadius: 2 }} />
            <span style={{ fontSize: 11, letterSpacing: '0.14em', color: '#87ceeb', textTransform: 'uppercase', fontWeight: 600 }}>Profile</span>
          </div>
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(26px, 6vw, 36px)', letterSpacing: '0.04em', color: '#fff', lineHeight: 1, margin: 0 }}>
            Update Details
          </h2>
          <p style={{ color: '#444', fontSize: 13, marginTop: 7, marginBottom: 0 }}>
            Editing as <span style={{ color: '#87ceeb', fontWeight: 500 }}>{displayName || email}</span>
          </p>
        </div>

        <div style={{ height: 1, background: 'linear-gradient(90deg, transparent, #1e1e1e, transparent)', marginBottom: 20 }} />

        <form onSubmit={handleSubmit}>
          <motion.div className="upp-fields-grid" variants={containerVariants} initial="hidden" animate="show">
            {FIELDS.map(({ id, label, type, placeholder }) => (
              <motion.div key={id} variants={itemVariants}>
                <label htmlFor={id} style={{
                  display: 'block', fontSize: 10.5, fontWeight: 600, letterSpacing: '0.13em',
                  textTransform: 'uppercase', color: focused === id ? '#87ceeb' : '#555',
                  marginBottom: 7, transition: 'color 0.2s',
                }}>
                  {label}
                </label>
                <input
                  id={id} name={id} type={type} value={profileData[id]}
                  onChange={handleChange}
                  onFocus={() => setFocused(id)} onBlur={() => setFocused(null)}
                  placeholder={placeholder} className="upp-input"
                />
              </motion.div>
            ))}
          </motion.div>

          <div style={{ height: 1, background: 'linear-gradient(90deg, transparent, #1e1e1e, transparent)', margin: '20px 0' }} />

          <motion.button
            type="submit" disabled={loading}
            whileHover={!loading ? { scale: 1.015, y: -1 } : {}}
            whileTap={!loading ? { scale: 0.98 } : {}}
            style={{
              width: '100%', padding: '13px 0', borderRadius: 10, border: 'none',
              background: loading ? '#1a1a1a' : '#87ceeb',
              color: loading ? '#444' : '#0a0a0a',
              fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 13,
              letterSpacing: '0.09em', textTransform: 'uppercase',
              cursor: loading ? 'not-allowed' : 'pointer',
              boxShadow: loading ? 'none' : '0 0 24px rgba(135,206,235,0.2), 0 4px 16px rgba(0,0,0,0.4)',
              transition: 'background 0.25s, color 0.25s, box-shadow 0.25s',
              position: 'relative', overflow: 'hidden',
            }}
          >
            {!loading && (
              <span className="absolute inset-0 pointer-events-none"
                style={{ background: 'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.18) 50%, transparent 70%)' }} />
            )}
            {loading ? (
              <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                <motion.span animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                  style={{ display: 'inline-block', fontSize: 14 }}>◌</motion.span>
                Saving...
              </span>
            ) : 'Save Changes →'}
          </motion.button>
        </form>
      </motion.div>
    </>
  );
};

export default UpdateProfile;