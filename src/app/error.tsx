"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertCircle } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-md text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-red-500/10 border border-red-500/20 mb-6">
          <AlertCircle className="w-6 h-6 text-red-400" />
        </div>
        <h1 className="text-2xl font-semibold mb-3">Something broke.</h1>
        <p className="text-fg-muted mb-6">
          Not your fault. Try again, or head back to the dashboard.
        </p>
        <div className="flex gap-2 justify-center">
          <button
            onClick={reset}
            className="bg-accent text-accent-fg px-4 py-2 rounded-md hover:bg-accent-hover transition font-medium"
          >
            Try again
          </button>
          <Link
            href="/dashboard"
            className="border border-border hover:border-border-strong px-4 py-2 rounded-md transition"
          >
            Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}