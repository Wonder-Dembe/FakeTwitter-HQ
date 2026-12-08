
import { useState } from "react";
import "./Login.css";

function Login({ onLogin, onBack }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (isSignUp && !name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    onLogin(name.trim() || email.split("@")[0]);
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <button className="login-back" onClick={onBack}>
          ← Back to Home
        </button>

        <div className="login-logo">𝕏</div>

        <h1>{isSignUp ? "Create your account" : "Sign in to X"}</h1>
        <p className="login-subtitle">
          {isSignUp
            ? "Join the conversation today."
            : "Welcome back! Sign in to continue."}
        </p>

        <form onSubmit={handleSubmit}>
          {isSignUp && (
            <input
              type="text"
              placeholder="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          )}

          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password (minimum 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p className="login-error">{error}</p>}

          <button className="login-submit" type="submit">
            {isSignUp ? "Create account" : "Log in"}
          </button>
        </form>

        <p className="login-switch">
          {isSignUp
            ? "Already have an account?"
            : "Don't have an account?"}
          <button
            type="button"
            onClick={() => {
              setIsSignUp(!isSignUp);
              setError("");
            }}
          >
            {isSignUp ? " Log in" : " Sign up"}
          </button>
        </p>
      </div>
    </div>
  );
}

export default Login;
