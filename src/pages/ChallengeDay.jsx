import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { challenge, today } from "../data";
import { getCurrentProfile, getDayState, saveDayState, saveProfile, syncProfile, validateStep } from "../utils";

export default function ChallengeDay() {
  const { dayNumber } = useParams();
  const day = Number(dayNumber);
  const nav = useNavigate();
  const [search] = useSearchParams();
  const recovering = search.get("recover") === "1";
  const [profile, setProfile] = useState(null);
  const [stepData, setStepData] = useState({});
  const [activeStep, setActiveStep] = useState(0);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const p = getCurrentProfile();
    if (!p) { nav("/login"); return; }
    const availableDay = p.currentDay || 1;
    if (day < 1 || day > challenge.totalDays || day > availableDay) { nav("/dashboard"); return; }
    const state = getDayState(p.email, day);
    const saved = state.stepData || {};
    const firstIncomplete = today.build.findIndex(step => !saved[step.type]?.completed);
    setProfile(p);
    setStepData(saved);
    setDone(Boolean(state.done) || p.completedDays.includes(day));
    setActiveStep(firstIncomplete === -1 ? today.build.length - 1 : firstIncomplete);
  }, [day, nav]);

  const completedCount = today.build.filter(step => stepData[step.type]?.completed).length;
  const allStepsDone = completedCount === today.build.length;
  const missed = profile?.missedDays?.includes(day);
  const isCompleted = profile?.completedDays?.includes(day);
  const availableDay = profile?.currentDay || 1;

  const heading = useMemo(() => (recovering || missed ? `Recover Day ${day}` : `Day ${day}`), [recovering, missed, day]);

  if (!profile) return null;

  function persist(next) {
    setStepData(next);
    saveDayState(profile.email, day, { stepData: next, done });
  }

  function updateValue(type, value) {
    const next = { ...stepData, [type]: { ...(stepData[type] || {}), value, completed: false } };
    persist(next);
  }

  function completeStep(index) {
    setError("");
    const step = today.build[index];
    const previousStepsDone = today.build.slice(0, index).every(s => stepData[s.type]?.completed);
    const value = stepData[step.type]?.value || "";
    if (!previousStepsDone) { setError("Complete the previous step first. The application controls the order."); return; }
    if (!validateStep(step, value)) {
      setError(step.type === "about" || step.type === "interaction"
        ? `This step needs at least ${step.minLength} characters of meaningful proof.`
        : `Enter a valid ${step.type === "github" ? "GitHub" : step.type === "linkedin" ? "LinkedIn" : "live"} URL before completing this step.`);
      return;
    }
    const next = { ...stepData, [step.type]: { value, completed: true, completedAt: new Date().toISOString() } };
    persist(next);
    if (index < today.build.length - 1) setActiveStep(index + 1);
  }

  function submitDay() {
    setError("");
    if (!allStepsDone) { setError("Complete every challenge step. You cannot manually skip or tick a step."); return; }
    const alreadyCompleted = profile.completedDays.includes(day);
    const wasMissed = profile.missedDays.includes(day);
    const completionDate = new Date().toISOString();
    const next = syncProfile({
      ...profile,
      completedDays: alreadyCompleted ? profile.completedDays : [...profile.completedDays, day],
      missedDays: profile.missedDays.filter(d => d !== day),
      recoveredDays: wasMissed && !profile.recoveredDays.includes(day) ? [...profile.recoveredDays, day] : profile.recoveredDays,
      completedAt: { ...(profile.completedAt || {}), [day]: completionDate }
    });
    saveProfile(next);
    saveDayState(profile.email, day, { stepData, done: true });
    setProfile(next);
    setDone(true);
  }

  return (
    <main className="page">
      <header className="topbar"><Link to="/dashboard">← Dashboard</Link><small>{heading.toUpperCase()} / {challenge.totalDays}</small></header>

      <section className="greet">
        <small>{recovering || missed ? "RECOVERY MODE" : "GUIDED CHALLENGE"}</small>
        <h1>{today.title}</h1><p>{today.subtitle}</p>
        {missed && !done && <div className="notice">⚠ Day {day} was missed. Recover it without losing your completed progress.</div>}
      </section>

      <section className="dark box">
        <small>YOUR GOAL</small><h2>Complete the steps in order.</h2><p>{today.objective}</p>
        <div className="tags">◷ {today.time}　 ◈ {today.difficulty}　 {recovering || missed ? "↻ recovery" : "🔓 current challenge"}</div>
      </section>

      <section className="section">
        <div className="split"><b>Today's guided steps</b><span>{completedCount}/{today.build.length} verified</span></div>
        <div className="bar"><i style={{ width: `${completedCount / today.build.length * 100}%` }} /></div>

        {today.build.map((step, index) => {
          const state = stepData[step.type] || {};
          const completed = Boolean(state.completed);
          const previousDone = index === 0 || today.build[index - 1] && stepData[today.build[index - 1].type]?.completed;
          const locked = !previousDone || done;
          const open = activeStep === index && !done;
          return (
            <div className={`challenge-step ${completed ? "checked" : ""} ${locked && !completed ? "step-locked" : ""}`} key={step.type}>
              <button className="step-header" type="button" disabled={locked && !completed} onClick={() => setActiveStep(index)}>
                <span className="step-icon">{completed ? "✓" : locked ? "🔒" : "→"}</span>
                <span><b>Step {index + 1}</b><strong>{step.title}</strong>{locked && !completed && <small>Complete Step {index} first.</small>}</span>
                <span>{completed ? "VERIFIED" : open ? "OPEN" : ""}</span>
              </button>

              {open && (
                <div className="step-panel">
                  <p>{step.instruction}</p>
                  <label>{step.type === "about" ? "Your About / Skills proof" : step.type === "interaction" ? "Describe your interaction" : `${step.type === "github" ? "GitHub repository" : step.type === "deploy" ? "Live deployment" : step.type === "linkedin" ? "LinkedIn post" : "Portfolio"} URL`}
                    <textarea
                      rows={step.type === "about" || step.type === "interaction" ? 5 : 2}
                      value={state.value || ""}
                      onChange={e => updateValue(step.type, e.target.value)}
                      placeholder={step.placeholder}
                    />
                  </label>
                  <button className="btn primary" type="button" onClick={() => completeStep(index)}>Verify & complete Step {index + 1} →</button>
                  {state.completed && <div className="success">✓ This step has been verified by the application.</div>}
                </div>
              )}
            </div>
          );
        })}
        <p className="hint">The check marks are controlled by the application. You cannot manually skip a step.</p>
      </section>

      <section className="box">
        <small>DAY COMPLETION</small>
        <h2>{isCompleted || done ? "Your work is saved." : "Finish the challenge."}</h2>
        <p>{allStepsDone ? "All six completion conditions are verified. You can now complete this day." : "Finish every step above. The final button unlocks automatically only after all conditions pass."}</p>
        {!done && <button className="btn primary full" type="button" disabled={!allStepsDone} onClick={submitDay}>{recovering || missed ? "Complete & recover this day →" : "Complete Day & save progress →"}</button>}
        {error && <div className="error">{error}</div>}
        {done && <div className="success">🎉 Day {day} completed and saved to <b>{profile.email}</b>. {recovering || missed ? "This missed day was recovered without resetting your journey." : "Your progress is safely saved."}<Link className="btn secondary full" to="/dashboard">Return to dashboard →</Link></div>}
      </section>
    </main>
  );
}
