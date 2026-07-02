import { cn } from "@/lib/utils";

const styles: Record<string, string> = {
  Easy: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  Medium: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  Hard: "bg-rose-500/10 text-rose-400 border-rose-500/20",
  "—": "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
};

export function DifficultyBadge({ level }: { level: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border",
        styles[level] ?? styles["—"]
      )}
    >
      {level}
    </span>
  );
}