import React, { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { ContextAPI } from '../Pages/Context'

// ✅ Reads from ContextAPI (onAuthStateChanged) — NOT localStorage.
//    authUserData === undefined → still loading, render nothing (no flash).
//    authUserData === object    → already logged in, bounce to home.
//    authUserData === null      → logged out, allow access to public page.

const PublicRouters = ({ children }) => {
  const { authUserData } = useContext(ContextAPI)

  if (authUserData === undefined) return null // still resolving, show nothing

  if (authUserData) return <Navigate to="/" replace /> // already logged in

  return children
}

export default PublicRouters