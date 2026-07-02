"use client";

import { useState, useTransition } from "react";
import { setCsStatus } from "@/app/dashboard/actions";
import { cn } from "@/lib/utils";
import type { CsProgress } from "@/lib/database.types";

const STATES: CsProgress["status"][] = ["Not started", "Learning", "Comfortable", "Revisit"];

const styles: Record<string, string> = {
  "Not started": "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
  Learning: "bg-sky-500/10 text-sky-400 border-sky-500/20",
  Comfortable: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  Revisit: "bg-amber-500/10 text-amber-400 border-amber-500/20",
};

export function CsStatusPicker({
  topicId,
  initialStatus,
}: {
  topicId: number;
  initialStatus: CsProgress["status"];
}) {
  const [status, setStatus] = useState(initialStatus);
  const [pending, startTransition] = useTransition();

  function pick(next: CsProgress["status"]) {
    setStatus(next);
    startTransition(async () => {
      await setCsStatus(topicId, next);
    });
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-fg-muted">Status:</span>
      <div className="flex gap-1.5 flex-wrap">
        {STATES.map((s) => (
          <button
            key={s}
            onClick={() => pick(s)}
            disabled={pending}
            className={cn(
              "px-2.5 py-0.5 rounded text-xs font-medium border transition disabled:opacity-50",
              status === s
                ? styles[s]
                : "bg-bg-elevated text-fg-subtle border-border hover:border-border-strong"
            )}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}