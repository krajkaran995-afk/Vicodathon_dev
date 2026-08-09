import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { achievements, challenge, today } from "../data";
import { getCurrentProfile, logoutProfile } from "../utils";

export default function Dashboard() {
  const nav = useNavigate();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const p = getCurrentProfile();
    if (!p) {
      nav("/login");
      return;
    }
    setProfile(p);
  }, [nav]);

  const activeDay = profile?.currentDay || 1;

  if (!profile) return null;

  const completed = profile.completedDays || [];
  const missed = profile.missedDays || [];
  const recovered = profile.recoveredDays || [];
  const pct = Math.round(completed.length / challenge.totalDays * 100);
  const doneToday = completed.includes(activeDay);
  const allComplete = completed.length >= 60;

  function logout() {
    logoutProfile();
    nav("/");
  }

  function recover(day) {
    // Keep the day marked as missed until the recovery task is actually completed.
    nav(`/day/${day}?recover=1`);
  }

  const visibleDays = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <main className="page">
      <header className="topbar">
        <div className="brand"><b>A</b> ABTalks</div>
        <button onClick={logout}>Log out</button>
      </header>

      <section className="greet">
        <small>{allComplete ? "CHALLENGE COMPLETE" : `DAY ${activeDay} • TODAY`}</small>
        <h1>Good to see you, {profile.name.split(" ")[0]} 👋</h1>
        <p>
          {allComplete
            ? "You completed the full 60-day journey. Your work stays saved."
            : doneToday
              ? `Day ${activeDay} is complete. Your next challenge will unlock with the next calendar day.`
              : "Your progress belongs to your profile. Missed days never restart your challenge."}
        </p>
      </section>

      <div className="stats">
        <div className="stat dark">
          🔥<strong>{profile.streak}</strong><span>day streak</span>
          <small>Best: {profile.bestStreak}</small>
        </div>
        <div className="stat">
          ◎<strong>{completed.length}/60</strong><span>days completed</span>
          <small>{pct}% complete</small>
        </div>
      </div>

      <section className="box">
        <small>{doneToday ? "TODAY COMPLETED" : "CURRENT TASK"}</small>
        <h2>{doneToday ? `Day ${activeDay} is complete ✓` : today.title}</h2>
        <p>{doneToday ? "Take a break. Your next day will unlock automatically." : today.subtitle}</p>
        {!doneToday && !allComplete && (
          <Link className="btn primary full" to={`/day/${activeDay}`}>
            Continue Day {activeDay} →
          </Link>
        )}
        {doneToday && <div className="success">🎉 Great work. Your progress is safely saved to this profile.</div>}
      </section>

      <section className="progress">
        <b>60-day journey</b><span>{completed.length}/60</span>
        <div><i style={{ width: pct + "%" }} /></div>
        <div className="journey-meta">
          <span>✓ {completed.length} completed</span>
          <span>⚠ {missed.length} recoverable</span>
          <span>↻ {recovered.length} recovered</span>
        </div>
      </section>

      <section className="box">
        <div className="split"><b>Your journey</b><span>Tap a completed, current, or recoverable day to open it</span></div>
        <div className="day-grid">
          {visibleDays.map(day => {
            const isCompleted = completed.includes(day);
            const isMissed = missed.includes(day);
            const isAvailable = day <= activeDay;
            const isCurrent = day === activeDay && !isCompleted;
            const isFuture = !isAvailable;

            return (
              <Link
                key={day}
                className={`day-pill ${isCompleted ? "completed" : ""} ${isMissed ? "missed" : ""} ${isCurrent ? "current" : ""} ${isFuture ? "locked" : ""}`}
                to={isFuture ? "#" : `/day/${day}${isMissed ? "?recover=1" : ""}`}
                onClick={e => { if (isFuture) e.preventDefault(); }}
                title={isFuture ? "This day is not unlocked yet." : ""}
              >
                <b>{day}</b>
                <small>{isCompleted ? "✓ Completed" : isMissed ? "Recover" : isCurrent ? "Today" : "🔒 Future"}</small>
              </Link>
            );
          })}
        </div>
        <p className="hint">✓ Completed · 🔵 Today · ⚠ Recoverable · 🔒 Future</p>
      </section>

      {missed.length > 0 && (
        <section className="recover">
          <b>↻ MISSED DAYS</b>
          <h3>Don't restart. Recover what you missed.</h3>
          <p>Completed work stays safe. Pick a missed day whenever you're ready.</p>
          <div className="recover-list">
            {missed.slice(0, 6).map(day => (
              <button key={day} onClick={() => recover(day)}>
                Recover Day {day} →
              </button>
            ))}
          </div>
        </section>
      )}

      <section className="section">
        <b>Standing</b>
        {completed.length === 0 ? (
          <div className="row standing-empty">
            <strong>🌱 Not ranked yet</strong>
            <span>Complete your first challenge to enter the leaderboard.</span>
            <Link className="standing-action" to={`/day/${activeDay}`}>Start Day {activeDay} →</Link>
          </div>
        ) : (
          <div className="row standing-empty">
            <strong>📊 Progress recorded</strong>
            <span>You have completed {completed.length} of {challenge.totalDays} days. A live rank will appear when challenger leaderboard data is available.</span>
            <b>{pct}%</b>
          </div>
        )}
      </section>

      <section className="section">
        <b>Achievements</b>
        {achievements.map(a => {
          const deployed = Object.values(profile.dayProgress || {}).some(v => v?.stepData?.deploy?.completed) || Object.keys(profile.completedAt || {}).some(day => {
              try { return Boolean(JSON.parse(localStorage.getItem(`abtalks:${profile.email}:day:${day}`) || "null")?.stepData?.deploy?.completed); } catch { return false; }
            });
          const unlocked =
            (a.title.includes("4 day") && profile.bestStreak >= 4) ||
            (a.title.includes("First deploy") && deployed) ||
            (a.title.includes("10 days") && completed.length >= 10);
          return (
            <div className={`row ${unlocked ? "" : "muted"}`} key={a.title}>
              <span>{a.icon}</span>
              <span><strong>{a.title}</strong><br /><small>{unlocked ? a.text : a.title.includes("4 day") ? `Progress: ${Math.min(profile.bestStreak, 4)}/4 consecutive days` : a.title.includes("10 days") ? `Progress: ${Math.min(completed.length, 10)}/10 days` : "Complete the required challenge condition to unlock this."}</small></span>
              <b>{unlocked ? "✓" : "🔒"}</b>
            </div>
          );
        })}
      </section>
    </main>
  );
}
