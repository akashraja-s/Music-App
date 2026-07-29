import React, { useState } from 'react';
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { __AUTH } from '../../Backend/Firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { NavLink, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Login = () => {
  const initialLoginFormData = { email: '', password: '' };
  const [loginFormData, setLoginFormData] = useState(initialLoginFormData);
  const [eyeIconVisibility, setEyeIconVisibility] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const { email, password } = loginFormData;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setLoginFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      await signInWithEmailAndPassword(__AUTH, email, password);
      toast.success('Welcome back!');
      setLoginFormData(initialLoginFormData);
      navigate('/');
    } catch (err) {
      const messages = {
        'auth/user-not-found': 'No account found with this email.',
        'auth/wrong-password': 'Incorrect password. Please try again.',
        'auth/invalid-email': 'Please enter a valid email address.',
        'auth/too-many-requests': 'Too many attempts. Please try again later.',
        'auth/invalid-credential': 'Invalid email or password.',
      };
      toast.error(messages[err.code] || 'Login failed. Please try again.');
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
            radial-gradient(ellipse 60% 50% at 30% 30%, rgba(135,206,235,0.06) 0%, transparent 60%),
            radial-gradient(ellipse 40% 40% at 80% 70%, rgba(135,206,235,0.04) 0%, transparent 60%);
        }

        .auth-card {
          background: #111;
          border: 1px solid #1e1e1e;
          box-shadow: 0 0 0 1px rgba(135,206,235,0.05), 0 32px 64px rgba(0,0,0,0.6);
        }

        .auth-title {
          font-family: 'Bebas Neue', sans-serif;
          letter-spacing: 0.06em;
          color: #fff;
          line-height: 1;
        }

        .auth-label {
          font-family: 'DM Sans', sans-serif;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #666;
        }

        .auth-input-wrap input {
          width: 100%;
          padding: 13px 16px;
          border-radius: 10px;
          background: #0d0d0d;
          border: 1px solid #1e1e1e;
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          outline: none;
          transition: border-color 0.2s;
          box-sizing: border-box;
        }
        .auth-input-wrap input:focus { border-color: #87ceeb; }
        .auth-input-wrap input::placeholder { color: #333; }
        .auth-input-wrap.has-icon input { padding-right: 48px; }

        .eye-btn {
          position: absolute;
          right: 14px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: pointer;
          color: #444;
          font-size: 16px;
          padding: 2px;
          transition: color 0.2s;
          display: flex;
          align-items: center;
        }
        .eye-btn:hover { color: #87ceeb; }

        .auth-btn {
          background: #87ceeb;
          color: #0a0a0a;
          font-family: 'DM Sans', sans-serif;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          font-size: 13px;
          padding: 14px;
          border-radius: 10px;
          width: 100%;
          border: none;
          cursor: pointer;
          transition: all 0.2s;
        }
        .auth-btn:hover:not(:disabled) {
          background: #a8ddf0;
          transform: translateY(-1px);
          box-shadow: 0 8px 24px rgba(135,206,235,0.25);
        }
        .auth-btn:disabled { opacity: 0.5; cursor: not-allowed; }

        .divider-line {
          height: 1px;
          background: linear-gradient(90deg, transparent, #1e1e1e, transparent);
          margin: 20px 0;
        }

        .auth-link {
          color: #87ceeb;
          text-decoration: none;
          font-weight: 600;
          transition: opacity 0.2s;
        }
        .auth-link:hover { opacity: 0.75; }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up { animation: slideUp 0.4s ease forwards; }
        .field-group { margin-bottom: 18px; }
      `}</style>

      <section className="auth-bg w-full min-h-screen flex justify-center items-center p-4" style={{ fontFamily: "'DM Sans', sans-serif" }}>
        <div className="auth-card animate-slide-up w-full max-w-[400px] rounded-2xl p-8">

          <div style={{ marginBottom: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
              <div style={{ width: '28px', height: '3px', background: '#87ceeb', borderRadius: '2px' }} />
              <span style={{ fontSize: '11px', letterSpacing: '0.15em', color: '#87ceeb', textTransform: 'uppercase', fontWeight: 600 }}>
                Welcome Back
              </span>
            </div>
            <h1 className="auth-title" style={{ fontSize: '46px' }}>Sign In</h1>
            <p style={{ color: '#555', fontSize: '13px', marginTop: '6px' }}>Enter your credentials to continue</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="field-group">
              <label className="auth-label" style={{ display: 'block', marginBottom: '8px' }}>Email Address</label>
              <div className="auth-input-wrap">
                <input type="email" name="email" value={email} onChange={handleChange} placeholder="you@example.com" required />
              </div>
            </div>

            <div className="field-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <label className="auth-label">Password</label>
                <NavLink to="/forgot" style={{ fontSize: '12px', color: '#555', textDecoration: 'none', fontFamily: "'DM Sans', sans-serif", transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = '#87ceeb'}
                  onMouseLeave={e => e.target.style.color = '#555'}
                >
                  Forgot password?
                </NavLink>
              </div>
              <div className="auth-input-wrap has-icon" style={{ position: 'relative' }}>
                <input
                  type={eyeIconVisibility ? 'text' : 'password'}
                  name="password" value={password} onChange={handleChange}
                  placeholder="••••••••" required
                />
                <button type="button" className="eye-btn" onClick={() => setEyeIconVisibility(!eyeIconVisibility)}>
                  {eyeIconVisibility ? <FaEye /> : <FaEyeSlash />}
                </button>
              </div>
            </div>

            <div className="divider-line" />

            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In →'}
            </button>
          </form>

          <p style={{ textAlign: 'center', fontSize: '13px', color: '#555', marginTop: '20px' }}>
            Don't have an account?{' '}
            <NavLink to="/register" className="auth-link">Create one</NavLink>
          </p>
        </div>
      </section>
    </>
  );
};

export default Login;