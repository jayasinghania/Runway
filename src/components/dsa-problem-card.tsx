"use client";

import { useState, useTransition } from "react";
import { ExternalLink } from "lucide-react";
import { DifficultyBadge } from "./difficulty-badge";
import { StatusBadge } from "./status-badge";
import { setDsaStatus } from "@/app/dashboard/actions";
import { cn } from "@/lib/utils";
import type { DsaProblemWithProgress } from "@/lib/queries";

export function DsaProblemCard({ problem }: { problem: DsaProblemWithProgress }) {
  const [status, setStatus] = useState(problem.status);
  const [pending, startTransition] = useTransition();

  function handleToggle() {
    const nextStatus = status === "Done" ? "Not started" : "Done";
    setStatus(nextStatus);
    startTransition(async () => {
      await setDsaStatus(problem.id, nextStatus);
    });
  }

  const lcUrl = problem.lc_slug ? `https://leetcode.com/problems/${problem.lc_slug}/` : null;
  const isDone = status === "Done";

  return (
    <div className={cn("group border rounded-lg p-4 bg-bg-elevated transition-all", isDone ? "border-emerald-500/20 opacity-70" : "border-border hover:border-border-strong")}>
      <div className="flex items-start gap-4">
        <button onClick={handleToggle} disabled={pending} aria-label={`Cycle status: ${status}`} className={cn("shrink-0 mt-1 w-5 h-5 rounded-full border-2 transition-all flex items-center justify-center", isDone ? "bg-accent border-accent" : "border-border-strong hover:border-accent", pending && "opacity-50")}>
          {isDone && (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-accent-fg">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4 mb-1">
            <h3 className={cn("font-medium text-fg", isDone && "line-through decoration-fg-subtle")}>
              {problem.lc_number && <span className="text-fg-subtle mr-2">#{problem.lc_number}</span>}
              {problem.title}
            </h3>
            {lcUrl && <a href={lcUrl} target="_blank" rel="noopener noreferrer" aria-label="Open on LeetCode" className="shrink-0 text-fg-subtle hover:text-accent transition"><ExternalLink className="w-4 h-4" /></a>}
          </div>

          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <DifficultyBadge level={problem.difficulty} />
            {problem.est_minutes && <span className="text-xs text-fg-subtle">~{problem.est_minutes} min</span>}
          </div>

          {problem.notes && <p className="text-sm text-fg-muted mt-2 leading-relaxed">{problem.notes}</p>}
        </div>
      </div>

    </div>
  );
}