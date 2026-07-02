import { cn } from "@/lib/utils";
import { Circle, CircleDashed, CircleCheck, RefreshCw } from "lucide-react";

const styles = {
  "Not started": {
    className: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
    icon: Circle,
  },
  "In progress": {
    className: "bg-sky-500/10 text-sky-400 border-sky-500/20",
    icon: CircleDashed,
  },
  Done: {
    className: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    icon: CircleCheck,
  },
  Revisit: {
    className: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    icon: RefreshCw,
  },
} as const;

type StatusKey = keyof typeof styles;

export function StatusBadge({ status }: { status: string }) {
  const s = styles[status as StatusKey] ?? styles["Not started"];
  const Icon = s.icon;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium border",
        s.className
      )}
    >
      <Icon className="w-3 h-3" />
      {status}
    </span>
  );
}