import React, { createContext, useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { __AUTH, __DB } from "../../Backend/Firebase";
import { collection, doc, getDocs, onSnapshot } from "firebase/firestore";
import toast from "react-hot-toast";

export let ContextAPI = createContext();

const toastOpts = {
  style: {
    background: "rgba(41, 44, 53, 0.95)",
    backdropFilter: "blur(14px)",
    WebkitBackdropFilter: "blur(14px)",
    border: "1px solid rgba(135, 206, 235, 0.2)",
    color: "#fff",
    fontFamily: "'Syne', sans-serif",
    fontSize: "0.85rem",
    borderRadius: "10px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.35), 0 0 0 1px rgba(135,206,235,0.08)",
    padding: "10px 16px",
  },
  success: { iconTheme: { primary: "#87ceeb", secondary: "transparent" } },
  error:   { iconTheme: { primary: "#fca5a5", secondary: "transparent" } },
};

const Context = (props) => {
  const [allAlbums, setAllAlbums]           = useState([]);
  const [authUserData, setAuthUserData]     = useState(undefined); // ✅ FIX 2: undefined = "still loading", null = "logged out"
  const [authProfileData, setAuthProfileData] = useState(null);
  const [albumSongs, setAlbumSongs]         = useState([]);

  const uid = authUserData?.uid || "";

  // ── Cloudinary upload ────────────────────────────────────────────────────
  const uploadOnCloudinary = async (event) => {
    const file = event.target.files[0];
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "musicWebsite");
    formData.append("cloud_name", "dhqptvxqy");

    const loadingToast = toast.loading("Uploading file...", { style: toastOpts.style });
    try {
      const response = await fetch("https://api.cloudinary.com/v1_1/dhqptvxqy/upload", {
        method: "POST",
        body: formData,
      });
      if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
      const data = await response.json();
      toast.dismiss(loadingToast);
      toast.success("File uploaded!", toastOpts);
      return data.secure_url;
    } catch (error) {
      toast.dismiss(loadingToast);
      toast.error("Error uploading file", toastOpts);
    }
  };

  // ── Firestore: user profile (realtime) ──────────────────────────────────
  useEffect(() => {
    if (!uid) {
      setAuthProfileData(null);
      return;
    }
    const unsubscribe = onSnapshot(doc(__DB, "user_Profile", uid), (snap) => {
      setAuthProfileData(snap.data() ?? null);
    });
    return () => unsubscribe();
  }, [uid]);

  // ── Firebase Auth: listen for login / logout ─────────────────────────────
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(__AUTH, (userInfo) => {
      if (userInfo) { setAuthUserData(userInfo) }
else { setAuthUserData(null) }
    });
    return () => unsubscribe();
  }, []);

  // ── Logout ───────────────────────────────────────────────────────────────
  const handleLogOut = async (e) => {
    e?.preventDefault();
    const loadingToast = toast.loading("Signing out...", { style: toastOpts.style });
    try {
      await signOut(__AUTH);
      setAuthUserData(null);
      setAuthProfileData(null);
      window.localStorage.removeItem("TOKEN");
      toast.dismiss(loadingToast);
      toast.success("Logout Successful", toastOpts);
      window.location.href = "/"; // Context lives outside the router so useNavigate can't be used here
    } catch (error) {
      toast.dismiss(loadingToast);
      toast.error("Logout failed. Try again.", toastOpts);
    }
  };

  // ── Firestore: fetch all albums ──────────────────────────────────────────
  const fetchAllAlbums = async () => {
    try {
      const snapshot = await getDocs(collection(__DB, "albumData"));
      const payload = snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
      setAllAlbums(payload); // ✅ FIX 3: was [...allAlbums, ...payload] → duplicated on every re-render
    } catch (error) {
      console.error("Failed to fetch albums:", error);
    }
  };

  useEffect(() => {
    fetchAllAlbums();
  }, []);

  return (
    <ContextAPI.Provider
      value={{
        authUserData,        // undefined = loading | null = logged out | object = logged in
        handleLogOut,
        authProfileData,
        albumSongs,
        setAlbumSongs,
        uploadOnCloudinary,
        allAlbums,
      }}
    >
      {props.children}
    </ContextAPI.Provider>
  );
};

export default Context;