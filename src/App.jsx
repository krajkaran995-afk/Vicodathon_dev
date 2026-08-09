import React from "react";
import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ChallengeDay from "./pages/ChallengeDay";
import { getCurrentProfile } from "./utils";

function Nav() {
  const l = useLocation();
  const profile = getCurrentProfile();
  if (l.pathname === "/" || l.pathname === "/login" || !profile) return null;
  const activeDay = Math.min(
    60,
    Math.floor((new Date() - new Date(`${profile.startDate}T00:00:00`)) / 86400000) + 1
  );

  return (
    <nav className="bottom-nav">
      <Link className={l.pathname === "/dashboard" ? "active" : ""} to="/dashboard">▦<small>Dashboard</small></Link>
      <Link className={l.pathname.startsWith("/day/") ? "active" : ""} to={`/day/${activeDay}`}>✓<small>Today's task</small></Link>
      <Link to="/">⌂<small>About</small></Link>
    </nav>
  );
}

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/day/:dayNumber" element={<ChallengeDay />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      <Nav />
    </>
  );
}
