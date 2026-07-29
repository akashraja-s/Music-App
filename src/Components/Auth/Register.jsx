import React, { useState } from 'react';
import { TbEyeglass, TbEyeglassOff } from "react-icons/tb";
import { __AUTH, __DB } from '../../Backend/Firebase';
import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { NavLink, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Register = () => {
  const initialRegisteredUserDetails = { username: '', email: '', password: '', confirmPassword: '' };
  const [registerFormData, setRegisterFormData] = useState(initialRegisteredUserDetails);
  const [eyeIconVisibility, setEyeIconVisibility] = useState(false);
  const [confirmEyeVisible, setConfirmEyeVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const { username, email, password, confirmPassword } = registerFormData;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setRegisterFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (password !== confirmPassword) { toast.error("Passwords do not match!"); return; }
    setLoading(true);
    try {
      const userData = await createUserWithEmailAndPassword(__AUTH, email, password);
      const user = userData.user;
      await updateProfile(user, {
        displayName: username,
        photoURL: "https://i.pinimg.com/originals/53/88/63/5388638a6312160427abcc0e240dc1cb.jpg",
      });
      await setDoc(doc(__DB, "user_Profile", user.uid), {
        displayName: username,
        fullName: username,
        email: email,
        photoURL: "https://i.pinimg.com/originals/53/88/63/5388638a6312160427abcc0e240dc1cb.jpg",
        isAdmin: false,
        createdAt: new Date().toISOString(),
      });
      await sendEmailVerification(user);
      toast.success('Account created! Please verify your email.');
      setRegisterFormData(initialRegisteredUserDetails);
      navigate('/login');
    } catch (error) {
      const messages = {
        'auth/email-already-in-use': 'This email is already registered.',
        'auth/weak-password': 'Password must be at least 6 characters.',
        'auth/invalid-email': 'Please enter a valid email address.',
      };
      toast.error(messages[error.code] || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600&display=swap');

        .auth-bg {
          background: #080808;
          background-image:
            radial-gradient(ellipse 60% 50% at 70% 20%, rgba(135,206,235,0.06) 0%, transparent 60%),
            radial-gradient(ellipse 40% 40% at 20% 80%, rgba(135,206,235,0.04) 0%, transparent 60%);
        }
        .auth-card {
          background: #111;
          border: 1px solid #1e1e1e;
          box-shadow: 0 0 0 1px rgba(135,206,235,0.05), 0 32px 64px rgba(0,0,0,0.6);
        }
        .auth-title { font-family: 'Bebas Neue', sans-serif; letter-spacing: 0.06em; color: #fff; line-height: 1; }
        .auth-label { font-family: 'DM Sans', sans-serif; font-size: 11px; font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase; color: #666; }

        .auth-input-wrap input {
          width: 100%; padding: 13px 16px; border-radius: 10px;
          background: #0d0d0d; border: 1px solid #1e1e1e; color: #fff;
          font-family: 'DM Sans', sans-serif; font-size: 14px;
          outline: none; transition: border-color 0.2s; box-sizing: border-box;
        }
        .auth-input-wrap input:focus { border-color: #87ceeb; }
        .auth-input-wrap input::placeholder { color: #333; }
        .auth-input-wrap.has-icon input { padding-right: 48px; }

        .eye-btn {
          position: absolute; right: 14px; top: 50%; transform: translateY(-50%);
          background: none; border: none; cursor: pointer; color: #444;
          font-size: 17px; padding: 2px; transition: color 0.2s; display: flex; align-items: center;
        }
        .eye-btn:hover { color: #87ceeb; }

        .auth-btn {
          background: #87ceeb; color: #0a0a0a; font-family: 'DM Sans', sans-serif;
          font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
          font-size: 13px; padding: 14px; border-radius: 10px; width: 100%;
          border: none; cursor: pointer; transition: all 0.2s;
        }
        .auth-btn:hover:not(:disabled) {
          background: #a8ddf0; transform: translateY(-1px);
          box-shadow: 0 8px 24px rgba(135,206,235,0.25);
        }
        .auth-btn:disabled { opacity: 0.5; cursor: not-allowed; }

        .divider-line { height: 1px; background: linear-gradient(90deg, transparent, #1e1e1e, transparent); margin: 20px 0; }
        .progress-bar { height: 3px; border-radius: 2px; background: #1a1a1a; overflow: hidden; margin-top: 6px; }
        .progress-fill { height: 100%; border-radius: 2px; transition: width 0.3s, background 0.3s; }

        .auth-link { color: #87ceeb; text-decoration: none; font-weight: 600; transition: opacity 0.2s; }
        .auth-link:hover { opacity: 0.75; }

        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-slide-up { animation: slideUp 0.4s ease forwards; }
        .field-group { margin-bottom: 18px; }
      `}</style>

      <section className="auth-bg w-full min-h-screen flex justify-center items-center p-4" style={{ fontFamily: "'DM Sans', sans-serif" }}>
        <div className="auth-card animate-slide-up w-full max-w-[420px] rounded-2xl p-8">

          <div style={{ marginBottom: '28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
              <div style={{ width: '28px', height: '3px', background: '#87ceeb', borderRadius: '2px' }} />
              <span style={{ fontSize: '11px', letterSpacing: '0.15em', color: '#87ceeb', textTransform: 'uppercase', fontWeight: 600 }}>
                Create Account
              </span>
            </div>
            <h1 className="auth-title" style={{ fontSize: '42px' }}>Join Us</h1>
            <p style={{ color: '#555', fontSize: '13px', marginTop: '6px', fontFamily: "'DM Sans', sans-serif" }}>Fill in your details to get started</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="field-group">
              <label className="auth-label" style={{ display: 'block', marginBottom: '8px' }}>Username</label>
              <div className="auth-input-wrap">
                <input name="username" value={username} onChange={handleChange} placeholder="Your display name" required />
              </div>
            </div>

            <div className="field-group">
              <label className="auth-label" style={{ display: 'block', marginBottom: '8px' }}>Email Address</label>
              <div className="auth-input-wrap">
                <input type="email" name="email" value={email} onChange={handleChange} placeholder="you@example.com" required />
              </div>
            </div>

            <div className="field-group">
              <label className="auth-label" style={{ display: 'block', marginBottom: '8px' }}>Password</label>
              <div className="auth-input-wrap has-icon" style={{ position: 'relative' }}>
                <input
                  type={eyeIconVisibility ? 'text' : 'password'}
                  name="password" value={password} onChange={handleChange}
                  placeholder="Min. 6 characters" required
                />
                <button type="button" className="eye-btn" onClick={() => setEyeIconVisibility(!eyeIconVisibility)}>
                  {eyeIconVisibility ? <TbEyeglass /> : <TbEyeglassOff />}
                </button>
              </div>
              {password && (
                <div className="progress-bar">
                  <div className="progress-fill" style={{
                    width: password.length < 6 ? '25%' : password.length < 10 ? '60%' : '100%',
                    background: password.length < 6 ? '#ff4444' : password.length < 10 ? '#ffaa00' : '#87ceeb',
                  }} />
                </div>
              )}
            </div>

            <div className="field-group">
              <label className="auth-label" style={{ display: 'block', marginBottom: '8px' }}>Confirm Password</label>
              <div className="auth-input-wrap has-icon" style={{ position: 'relative' }}>
                <input
                  type={confirmEyeVisible ? 'text' : 'password'}
                  name="confirmPassword" value={confirmPassword} onChange={handleChange}
                  placeholder="Re-enter password" required
                  style={{ borderColor: confirmPassword && confirmPassword !== password ? '#ff4444' : undefined }}
                />
                <button type="button" className="eye-btn" onClick={() => setConfirmEyeVisible(!confirmEyeVisible)}>
                  {confirmEyeVisible ? <TbEyeglass /> : <TbEyeglassOff />}
                </button>
              </div>
              {confirmPassword && confirmPassword !== password && (
                <p style={{ fontSize: '11px', color: '#ff4444', marginTop: '5px' }}>Passwords don't match</p>
              )}
            </div>

            <div className="divider-line" />

            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? 'Creating Account...' : 'Create Account →'}
            </button>
          </form>

          <p style={{ textAlign: 'center', fontSize: '13px', color: '#555', marginTop: '20px', fontFamily: "'DM Sans', sans-serif" }}>
            Already have an account?{' '}
            <NavLink to="/login" className="auth-link">Sign in</NavLink>
          </p>
        </div>
      </section>
    </>
  );
};

export default Register;