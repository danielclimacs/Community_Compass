import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import { Eye, EyeOff } from "lucide-react";
import "./auth.css";

function PasswordField({ name, label, placeholder, autoComplete }) {
  const [visible, setVisible] = useState(false);
  const Icon = visible ? Eye : EyeOff;

  return (
    <div className="auth-field">
      <label htmlFor={name}>{label}</label>
      <div className="auth-password">
        <input
          id={name}
          name={name}
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required
        />
        <button
          type="button"
          aria-label={visible ? "Hide password" : "Show password"}
          aria-controls={name}
          onClick={() => setVisible(!visible)}
        >
          <Icon size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export default function AuthPage({ register = false }) {
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const auth = useAuth();
  const { state } = useLocation();

  if (auth.isAuthenticated) {
    const from = state?.from;
    const internal = typeof from === "string" && /^\/(?![/\\])/.test(from);
    return <Navigate to={internal ? from : "/"} replace />;
  }

  async function submit(event) {
    event.preventDefault();
    if (pending || auth.status !== "ready") return;
    const form = event.currentTarget;
    const data = new FormData(form);

    if (register && data.get("password") !== data.get("confirmPassword")) {
      setMessage("Passwords do not match.");
      form.elements.confirmPassword.focus();
      return;
    }

    const email = data.get("email").trim();
    const password = data.get("password");
    setPending(true);
    setMessage("");
    try {
      if (register) {
        await auth.register({ fullName: data.get("fullName"), email, password });
      } else {
        await auth.login({ email, password, remember: data.has("remember") });
      }
    } catch (error) {
      const details = Object.values(error.data ?? {}).flat().find(value => typeof value === "string");
      setMessage(details || (register ? "Couldn’t create your account. Please try again."
        : "Couldn’t sign in. Check your email and password and try again."));
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="auth-page">
      <form className="auth-card" onSubmit={submit} onChange={() => setMessage("")}>
        <header>
          <h1>{register ? "Create Account" : "Welcome Back!"}</h1>
          {register && <p>Join your community and discover events near you.</p>}
        </header>

        {register && (
          <div className="auth-field">
            <label htmlFor="fullName">Full Name</label>
            <input id="fullName" name="fullName" autoComplete="name" pattern=".*\S.*" placeholder="Enter your full name" required />
          </div>
        )}

        <div className="auth-field">
          <label htmlFor="email">Email Address</label>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="Enter your email" required />
        </div>

        <PasswordField
          name="password"
          label="Password"
          placeholder={register ? "Create a password" : "Enter your password"}
          autoComplete={register ? "new-password" : "current-password"}
        />

        {register ? (
          <PasswordField
            name="confirmPassword"
            label="Confirm Password"
            placeholder="Re-enter your password"
            autoComplete="new-password"
          />
        ) : (
          <div className="auth-options">
            <label><input type="checkbox" name="remember" /> Remember me</label>
            <button type="button" onClick={() => setMessage("Password recovery is not available yet.")}>
              Forgot password?
            </button>
          </div>
        )}

        {auth.status === "failed" && (
          <p className="auth-message" role="alert">
            Couldn’t connect to the sign-in service. <button type="button" onClick={auth.retry}>Try again</button>
          </p>
        )}
        {message && <p className="auth-message" role="alert">{message}</p>}
        <button className="primary-button auth-submit" type="submit" disabled={pending || auth.status !== "ready"}>
          {pending ? "Please wait…" : register ? "Create Account" : "Sign In"}
        </button>
        <p className="auth-switch">
          {register ? "Already a member? " : "Not a member? "}
          <Link to={register ? "/login" : "/register"} state={state}>{register ? "Sign In" : "Sign Up"}</Link>
        </p>
      </form>
    </section>
  );
}
