import { useState } from "react";
import "./AuthPage.css";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values, mode) {
  const errors = {};
  const email = values.email.trim();
  const password = values.password;

  if (mode === "signup") {
    const name = values.name.trim();
    if (!name) {
      errors.name = "Enter your name.";
    } else if (name.length < 2) {
      errors.name = "Name must be at least 2 characters.";
    }
  }

  if (!email) {
    errors.email = "Enter your email.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!password.trim()) {
    errors.password = "Enter a password.";
  } else if (password.trim().length < 6) {
    errors.password = "Password must be at least 6 characters.";
  }

  if (mode === "signup") {
    if (!values.confirm) {
      errors.confirm = "Confirm your password.";
    } else if (values.confirm !== password) {
      errors.confirm = "Passwords do not match.";
    }
  }

  return errors;
}

function displayNameFromEmail(email) {
  const local = email.split("@")[0].replace(/[._+-]+/g, " ").trim();
  if (!local) return "Demo User";

  return local
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function handleFromEmail(email) {
  const local = email
    .split("@")[0]
    .replace(/[^a-zA-Z0-9_]/g, "")
    .slice(0, 15);

  return `@${local || "demo"}`;
}

function initials(name) {
  const value = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  return value || "D";
}

function buildDemoSession(values, mode) {
  const email = values.email.trim();
  const name =
    mode === "signup" ? values.name.trim() : displayNameFromEmail(email);

  return {
    name,
    username: handleFromEmail(email),
    avatar: initials(name),
    email,
  };
}

function AuthPage({ darkMode, onToggleDarkMode, onBack, onSuccess }) {
  const [mode, setMode] = useState("login");
  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const errors = submitted ? validate(values, mode) : {};
  const isSignup = mode === "signup";

  const updateField = (field) => (event) => {
    const nextValue = event.target.value;
    setValues((previous) => ({ ...previous, [field]: nextValue }));
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setSubmitted(false);
    setShowPassword(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate(values, mode);
    setSubmitted(true);
    if (Object.keys(nextErrors).length > 0) return;

    onSuccess(buildDemoSession(values, mode));
  };

  return (
    <div className={`auth-screen ${darkMode ? "dark-mode" : ""}`}>
      <header className="auth-topbar">
        <button type="button" className="auth-back" onClick={onBack}>
          ← Back to homepage
        </button>
        <button
          type="button"
          className="auth-theme"
          onClick={onToggleDarkMode}
          aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
        >
          {darkMode ? "☀" : "☾"}
        </button>
      </header>

      <main className="auth-panel">
        <div className="auth-logo" aria-hidden="true">
          𝕏
        </div>
        <h1>{isSignup ? "Sign up" : "Log in"}</h1>
        <p className="auth-lead">
          {isSignup
            ? "Create a demo profile and continue to the homepage."
            : "Use any valid email and password to open a demo session."}
        </p>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {isSignup && (
            <Field
              id="auth-name"
              label="Name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={updateField("name")}
              error={errors.name}
              maxLength={50}
            />
          )}

          <Field
            id="auth-email"
            label="Email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={updateField("email")}
            error={errors.email}
            maxLength={100}
          />

          <Field
            id="auth-password"
            label="Password"
            type={showPassword ? "text" : "password"}
            autoComplete={isSignup ? "new-password" : "current-password"}
            value={values.password}
            onChange={updateField("password")}
            error={errors.password}
            maxLength={64}
            trailing={
              <button
                type="button"
                className="auth-reveal"
                onClick={() => setShowPassword((previous) => !previous)}
                aria-pressed={showPassword}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            }
          />

          {isSignup && (
            <Field
              id="auth-confirm"
              label="Confirm password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              value={values.confirm}
              onChange={updateField("confirm")}
              error={errors.confirm}
              maxLength={64}
            />
          )}

          {submitted && Object.keys(errors).length > 0 && (
            <p className="auth-summary" role="alert">
              Check the highlighted fields and try again.
            </p>
          )}

          <button type="submit" className="auth-submit">
            {isSignup ? "Sign up" : "Log in"}
          </button>
        </form>

        <p className="auth-switch">
          {isSignup ? "Already have a demo profile?" : "New here?"}{" "}
          <button
            type="button"
            className="auth-link"
            onClick={() => switchMode(isSignup ? "login" : "signup")}
          >
            {isSignup ? "Log in" : "Sign up"}
          </button>
        </p>

        <p className="auth-disclaimer">
          Frontend demonstration only. Submitting this form checks the fields,
          then returns you to the homepage. It does not create a real account,
          store your password, or contact a server.
        </p>

        <button type="button" className="auth-home-link" onClick={onBack}>
          Return to homepage
        </button>
      </main>
    </div>
  );
}

function Field({
  id,
  label,
  type,
  autoComplete,
  value,
  onChange,
  error,
  maxLength,
  trailing,
}) {
  const errorId = `${id}-error`;

  return (
    <div className={`auth-field ${error ? "has-error" : ""}`}>
      <label htmlFor={id}>{label}</label>
      <div className="auth-input-wrap">
        <input
          id={id}
          type={type}
          autoComplete={autoComplete}
          value={value}
          onChange={onChange}
          maxLength={maxLength}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? errorId : undefined}
        />
        {trailing}
      </div>
      {error && (
        <p id={errorId} className="auth-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default AuthPage;
