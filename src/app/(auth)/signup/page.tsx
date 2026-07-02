"use client";

import { useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { signup } from "./actions";

export default function SignupPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    const res = await signup(formData);
    if (res?.error) {
      setError(res.error);
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="px-6 py-5 max-w-6xl mx-auto w-full">
        <Logo />
      </nav>
      <div className="flex-1 flex items-center justify-center px-6">
        <div className="w-full max-w-sm">
          <h1 className="text-2xl font-semibold mb-2">Start prepping</h1>
          <p className="text-fg-muted text-sm mb-8">
            Set up in 30 seconds. No credit card, no upsell.
          </p>

          <form action={handleSubmit} className="space-y-4">
            <Field label="Email" type="email" name="email" required />
            <Field
              label="Password"
              type="password"
              name="password"
              required
              minLength={6}
              placeholder="At least 6 characters"
            />

            {error && (
              <div className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-md px-3 py-2">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-accent text-accent-fg px-4 py-2.5 rounded-md hover:bg-accent-hover transition font-medium disabled:opacity-50"
            >
              {loading ? "Creating account…" : "Create account"}
            </button>
          </form>

          <p className="text-sm text-fg-muted mt-6">
            Already have an account?{" "}
            <Link href="/login" className="text-fg hover:text-accent transition">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="block">
      <span className="text-sm text-fg-muted mb-1.5 block">{label}</span>
      <input
        {...props}
        className="w-full bg-bg-elevated border border-border focus:border-accent transition px-3 py-2 rounded-md outline-none text-fg placeholder:text-fg-subtle"
      />
    </label>
  );
}