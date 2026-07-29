import { sendPasswordResetEmail } from 'firebase/auth';
import React, { useState } from 'react';
import { __AUTH } from '../../Backend/Firebase';
import { NavLink, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      await sendPasswordResetEmail(__AUTH, email);
      setSent(true);
      toast.success('Reset link sent! Check your inbox.');
    } catch (error) {
      const messages = {
        'auth/user-not-found': 'No account found with this email.',
        'auth/invalid-email': 'Please enter a valid email address.',
        'auth/too-many-requests': 'Too many attempts. Please wait and try again.',
      };
      toast.error(messages[error.code] || 'Failed to send email. Try again.');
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
            radial-gradient(ellipse 50% 60% at 50% 0%, rgba(135,206,235,0.07) 0%, transparent 65%),
            radial-gradient(ellipse 40% 40% at 80% 90%, rgba(135,206,235,0.04) 0%, transparent 60%);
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
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #666;
          font-family: 'DM Sans', sans-serif;
        }

        .auth-input {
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
        .auth-input:focus { border-color: #87ceeb; }
        .auth-input::placeholder { color: #333; }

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
          box-shadow: 0 8px 24px rgba(135,206,235,0.3);
        }
        .auth-btn:disabled { opacity: 0.5; cursor: not-allowed; }

        .auth-link {
          color: #87ceeb;
          text-decoration: none;
          font-weight: 600;
          font-family: 'DM Sans', sans-serif;
          transition: opacity 0.2s;
        }
        .auth-link:hover { opacity: 0.75; }

        .divider-line {
          height: 1px;
          background: linear-gradient(90deg, transparent, #1e1e1e, transparent);
          margin: 20px 0;
        }

        /* Success state */
        .success-icon {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: rgba(135,206,235,0.1);
          border: 1px solid rgba(135,206,235,0.25);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up { animation: slideUp 0.4s ease forwards; }

        @keyframes checkDraw {
          from { stroke-dashoffset: 40; opacity: 0; }
          to   { stroke-dashoffset: 0;  opacity: 1; }
        }
        .check-path {
          stroke-dasharray: 40;
          stroke-dashoffset: 40;
          animation: checkDraw 0.5s 0.15s ease forwards;
        }
      `}</style>

      <section
        className="auth-bg w-full min-h-screen flex justify-center items-center p-4"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        <div className="auth-card animate-slide-up w-full max-w-[400px] rounded-2xl p-8">

          {!sent ? (
            <>
              {/* Header */}
              <div style={{ marginBottom: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                  <div style={{ width: '28px', height: '3px', background: '#87ceeb', borderRadius: '2px' }} />
                  <span style={{ fontSize: '11px', letterSpacing: '0.15em', color: '#87ceeb', textTransform: 'uppercase', fontWeight: 600 }}>
                    Account Recovery
                  </span>
                </div>
                <h1 className="auth-title" style={{ fontSize: '40px' }}>Reset Password</h1>
                <p style={{ color: '#555', fontSize: '13px', marginTop: '8px', lineHeight: 1.6 }}>
                  Enter your email and we'll send you a link to reset your password.
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '18px' }}>
                  <label className="auth-label" style={{ display: 'block', marginBottom: '8px' }}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                    className="auth-input"
                  />
                </div>

                <div className="divider-line" />

                <button type="submit" className="auth-btn" disabled={loading}>
                  {loading ? 'Sending...' : 'Send Reset Link →'}
                </button>
              </form>

              <p style={{ textAlign: 'center', fontSize: '13px', color: '#555', marginTop: '20px' }}>
                Remember your password?{' '}
                <NavLink to="/login" className="auth-link">Sign in</NavLink>
              </p>
            </>
          ) : (
            /* Success state */
            <div style={{ textAlign: 'center', padding: '16px 0' }}>
              <div className="success-icon">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#87ceeb" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path className="check-path" d="M20 6L9 17l-5-5" />
                </svg>
              </div>

              <h1 className="auth-title" style={{ fontSize: '36px', marginBottom: '10px' }}>Check Your Inbox</h1>
              <p style={{ color: '#555', fontSize: '13px', lineHeight: 1.7, marginBottom: '28px' }}>
                We sent a password reset link to<br />
                <span style={{ color: '#87ceeb', fontWeight: 600 }}>{email}</span>
              </p>

              <div style={{
                background: 'rgba(135,206,235,0.05)',
                border: '1px solid rgba(135,206,235,0.12)',
                borderRadius: '10px',
                padding: '14px 16px',
                fontSize: '12px',
                color: '#555',
                lineHeight: 1.6,
                marginBottom: '28px',
                textAlign: 'left',
              }}>
                <span style={{ color: '#87ceeb', fontWeight: 600 }}>Didn't receive it?</span> Check your spam folder or{' '}
                <button
                  onClick={() => setSent(false)}
                  style={{ background: 'none', border: 'none', color: '#87ceeb', cursor: 'pointer', fontWeight: 600, fontSize: '12px', padding: 0, fontFamily: "'DM Sans', sans-serif" }}
                >
                  try a different email
                </button>.
              </div>

              <NavLink to="/login" className="auth-btn" style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }}>
                Back to Sign In
              </NavLink>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default ForgotPassword;