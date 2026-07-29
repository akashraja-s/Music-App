import React from "react";
import { NavLink } from "react-router-dom";

const HomeSideBar = () => {
  return (
    // ✅ Hidden completely on mobile, visible from md breakpoint up
    <section
      className="hidden md:flex w-[16%] h-full justify-center items-start pt-12"
      style={{
        background: 'linear-gradient(180deg, #0a0f1e 0%, #080c18 50%, #060a14 100%)',
        borderRight: '1px solid rgba(56,189,248,0.12)',
        boxShadow: '4px 0 24px rgba(56,189,248,0.06)',
        flexShrink: 0,
      }}
    >
      <NavLink
        to="/"
        className="w-[80%] py-3 text-center text-lg font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
        style={({ isActive }) => ({
          background: isActive
            ? 'linear-gradient(135deg, rgba(56,189,248,0.2), rgba(139,92,246,0.2))'
            : 'rgba(255,255,255,0.04)',
          color: isActive ? '#38bdf8' : 'rgba(255,255,255,0.75)',
          border: isActive
            ? '1px solid rgba(56,189,248,0.35)'
            : '1px solid rgba(255,255,255,0.08)',
          boxShadow: isActive ? '0 0 18px rgba(56,189,248,0.15)' : 'none',
          letterSpacing: '0.1em',
        })}
      >
        HOME
      </NavLink>
    </section>
  );
};

export default HomeSideBar;