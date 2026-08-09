import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginProfile, signupProfile } from "../utils";

export default function Login() {
  const nav = useNavigate();
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function go(e) {
    e.preventDefault();
    setError("");

    const result =
      mode === "login"
        ? loginProfile(email)
        : signupProfile(name, email);

    if (result.error) {
      setError(result.error);
      return;
    }

    nav("/dashboard");
  }

  function switchMode() {
    setError("");
    setMode(mode === "login" ? "signup" : "login");
  }

  return (
    <main className="page narrow">
      <header className="topbar">
        <Link to="/">← ABTalks</Link>
        <small>STUDENT ACCESS</small>
      </header>

      <section className="login">
        <b className="logo">A</b>
        <small>{mode === "login" ? "WELCOME BACK" : "START YOUR CHALLENGE"}</small>
        <h1>{mode === "login" ? "Log in to continue." : "Create your student profile."}</h1>
        <p>
          Your challenge progress is tied to your email profile, so logging in
          again resumes your own journey instead of showing everyone the same day.
        </p>

        <form onSubmit={go}>
          {mode === "signup" && (
            <label>Name
              <input value={name} onChange={e => setName(e.target.value)} placeholder="Raj Karan" required />
            </label>
          )}
          <label>Email
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required />
          </label>
          <label>Password
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required />
          </label>
          <button className="btn primary full">
            {mode === "login" ? "Log in →" : "Create profile →"}
          </button>
        </form>

        {error && <div className="error">{error}</div>}

        <button className="switch" onClick={switchMode}>
          {mode === "login" ? "New here? Create a profile" : "Already have a profile? Log in"}
        </button>
      </section>
    </main>
  );
}
