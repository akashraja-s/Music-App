import React, { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { ContextAPI } from '../Pages/Context'

// ✅ Reads from ContextAPI (onAuthStateChanged) — NOT localStorage.
//    authUserData === undefined → Firebase still resolving, show nothing.
//    authUserData === null      → Logged out, redirect to /login.
//    authUserData === object    → Logged in, render the page.

const PrivateRouters = ({ children }) => {
  const { authUserData } = useContext(ContextAPI)

  if (authUserData === undefined) {
    // Firebase hasn't finished checking yet — avoid a false redirect
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#080808',
        }}
      >
        <span style={{ color: '#87ceeb', fontFamily: 'sans-serif', fontSize: 14 }}>
          Loading…
        </span>
      </div>
    )
  }

  if (!authUserData) return <Navigate to="/login" replace />

  return children
}

export default PrivateRouters