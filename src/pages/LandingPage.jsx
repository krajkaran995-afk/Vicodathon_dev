import React from "react";
import { Link } from "react-router-dom";
import { getCurrentProfile } from "../utils";

export default function LandingPage() {
  const profile = getCurrentProfile();
  const availableDay = profile
    ? Math.min(60, Math.floor((new Date() - new Date(`${profile.startDate}T00:00:00`)) / 86400000) + 1)
    : 1;
  const doneToday = profile?.completedDays?.includes(availableDay);

  return (
    <main className="page">
      <header className="topbar">
        <div className="brand"><b>A</b> ABTalks</div>
        {profile ? <Link to="/dashboard">Dashboard</Link> : <Link to="/login">Log in</Link>}
      </header>

      <section className="hero">
        <small>60 DAYS • BUILD • SHARE • GROW</small>
        <h1>Build proof of work.<br /><em>One day at a time.</em></h1>
        <p>
          A guided 60-day challenge for students who want to stop only learning
          and start building real work they can show.
        </p>

        {profile ? (
          <div className="resume-card">
            <small>WELCOME BACK, {profile.name.split(" ")[0].toUpperCase()} 👋</small>
            <h3>
              {doneToday ? `Day ${availableDay} completed.` : `You're on Day ${availableDay}.`}
            </h3>
            <p>Your progress is saved to your profile. Missing a day never resets your journey.</p>
            <Link className="btn primary" to="/dashboard">
              {doneToday ? "View my progress →" : `Continue Day ${availableDay} →`}
            </Link>
          </div>
        ) : (
          <div className="actions">
            <Link className="btn primary" to="/login">Start the 60-day challenge</Link>
            <a className="btn secondary" href="#how">See how it works</a>
          </div>
        )}

        <div className="trust">✓ Beginner-friendly　✓ Real projects　✓ Portfolio-ready　✓ Progress saved</div>
      </section>

      <section className="dark">
        <div>
          <small>THE PROMISE</small>
          <h2>60 days → 60 small wins</h2>
          <p>
            One focused task each day. Complete it, submit proof, and the next
            calendar day becomes available. Missed days can be recovered.
          </p>
        </div>
        <strong className="orb">60</strong>
      </section>

      <section id="how" className="section">
        <small>HOW IT WORKS</small>
        <h2>A guided path, not a checklist you have to manage alone.</h2>
        <div className="cards">
          <article><b>01</b><h3>Get today's task</h3><p>Only the current challenge is active. Future days stay locked.</p></article>
          <article><b>02</b><h3>Build & publish</h3><p>Work through guided steps, GitHub and deployment proof.</p></article>
          <article><b>03</b><h3>Recover, don't restart</h3><p>Miss a day? Your completed work stays safe and the missed day becomes recoverable.</p></article>
        </div>
      </section>
      <footer>ABTalks • 60 Day Challenge</footer>
    </main>
  );
}
