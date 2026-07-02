"use client";

import { useState } from "react";
import { Logo } from "@/components/logo";
import { setStartDate } from "./actions";
import { Calendar } from "lucide-react";

function todayISO() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export default function OnboardingPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    const res = await setStartDate(formData);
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
        <div className="w-full max-w-md">
          <div className="inline-flex items-center gap-2 text-xs text-fg-muted bg-bg-elevated border border-border rounded-full px-3 py-1 mb-6">
            <Calendar className="w-3 h-3 text-accent" />
            One quick setup
          </div>
          <h1 className="text-3xl font-semibold mb-3">Pick your start date.</h1>
          <p className="text-fg-muted text-sm mb-8">
            Your 56-day plan runs from this date. You can pick today, tomorrow, or any date in the near future. The dashboard will always show you what's on for today.
          </p>

          <form action={handleSubmit} className="space-y-4">
            <label className="block">
              <span className="text-sm text-fg-muted mb-1.5 block">Start date</span>
              <input type="date" name="start_date" defaultValue={todayISO()} required className="w-full bg-bg-elevated border border-border focus:border-accent transition px-3 py-2.5 rounded-md outline-none text-fg [color-scheme:dark]" />
            </label>

            {error && (
              <div className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-md px-3 py-2">
                {error}
              </div>
            )}

            <button type="submit" disabled={loading} className="w-full bg-accent text-accent-fg px-4 py-2.5 rounded-md hover:bg-accent-hover transition font-medium disabled:opacity-50">
              {loading ? "Setting up…" : "Lock it in"}
            </button>

            <p className="text-xs text-fg-subtle text-center pt-2">
              Tip: pick a Monday if you want your weekly review to fall on a Sunday.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}