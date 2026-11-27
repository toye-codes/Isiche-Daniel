import Link from "next/link";
import { loginAdmin } from "../../actions/login-admin";

export function AdminLoginPage({ error }: { error?: string }) {
  const message =
    error === "invalid-credentials"
      ? "Email or password is incorrect."
      : error === "unauthorized"
        ? "This account is not on the administrator allowlist."
        : error === "missing-fields"
          ? "Enter both your email and password."
          : null;
  return (
    <main className="admin-login-wrap">
      <section className="admin-login-card">
        <Link href="/admin" className="admin-brand">
          <span className="admin-brand-mark">IS</span>
          <span>
            <strong>Artist studio</strong>
            <small>Administration</small>
          </span>
        </Link>
        <div className="admin-eyebrow">SECURE ACCESS</div>
        <h1>Administrator sign in</h1>
        <p>Sign in with your administrator account.</p>
        {message && (
          <p className="admin-form-error" role="alert">
            {message}
          </p>
        )}
        <form action={loginAdmin} className="admin-form">
          <label>
            Email
            <input type="email" name="email" autoComplete="username" required />
          </label>
          <label>
            Password
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              required
            />
          </label>
          <button className="admin-button" type="submit">
            Sign in
          </button>
        </form>
      </section>
    </main>
  );
}
