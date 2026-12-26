"use client";
import Link from "next/link";
import { useState } from "react";
import { authClient } from "@/lib/api";

function Field({
  label,
  name,
  type = "text",
  placeholder,
  pattern,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder: string;
  pattern?: string;
}) {
  const [show, setShow] = useState(false);
  const secret = type === "password";
  return (
    <label>
      <span>
        {label} <em aria-hidden>*</em>
      </span>
      <span className="field">
        <input
          name={name}
          type={secret && show ? "text" : type}
          placeholder={placeholder}
          pattern={pattern}
          required
          minLength={secret ? 8 : undefined}
        />
        {secret && (
          <button
            type="button"
            onClick={() => setShow(!show)}
            aria-pressed={show}
          >
            {show ? "Hide" : "Show"}
          </button>
        )}
      </span>
    </label>
  );
}

export function AuthForm({ isNew = false }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(e.currentTarget)) as Record<
      string,
      string
    >;
    if (isNew && v.password !== v.confirm)
      return setError("The passwords do not match.");
    setBusy(true);
    setError("");
    const { confirm: _, ...fields } = v;
    const res = isNew
      ? await authClient.signUp.email(
          fields as unknown as Parameters<typeof authClient.signUp.email>[0],
        )
      : await authClient.signIn.email({ email: v.email, password: v.password });
    if (res.error) {
      setError(res.error.message ?? "Something went wrong. Please try again.");
      return setBusy(false);
    }
    window.location.assign("/dashboard");
  }

  return (
    <div className="auth wrap">
      <aside>
        <h2>{isNew ? "Start learning with us" : "Welcome back"}</h2>
        <p lang="bn">ক্লাস মিস হলেও শেখা থেমে থাকবে না।</p>
      </aside>
      <form onSubmit={submit}>
        <h1>{isNew ? "Create your account" : "Log in"}</h1>
        <p className="hint">
          Fields marked <em>*</em> are required.
        </p>
        <div className="grid">
          {isNew && (
            <>
              <Field label="Full name" name="name" placeholder="Your name" />
              <Field
                label="Student ID"
                name="studentId"
                placeholder="Your university ID"
              />
              <Field label="Department" name="department" placeholder="SWE" />
              <Field label="Batch" name="batch" placeholder="263" />
              <Field
                label="Phone number"
                name="phone"
                type="tel"
                placeholder="01XXXXXXXXX"
                pattern="01[3-9][0-9]{8}"
              />
            </>
          )}
          <Field
            label="Email"
            name="email"
            type="email"
            placeholder="you@example.com"
          />
          <Field
            label="Password"
            name="password"
            type="password"
            placeholder="At least 8 characters"
          />
          {isNew && (
            <Field
              label="Confirm password"
              name="confirm"
              type="password"
              placeholder="Type it again"
            />
          )}
        </div>
        {error && <p role="alert">{error}</p>}
        <button className="btn" disabled={busy}>
          {busy ? "Please wait…" : isNew ? "Create account" : "Log in"}
        </button>
        <Link href={isNew ? "/login" : "/register"}>
          {isNew ? "Already registered? Log in" : "New here? Create an account"}
        </Link>
      </form>
    </div>
  );
}
