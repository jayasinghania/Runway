export function ProgressBar({
  done,
  total,
  label,
}: {
  done: number;
  total: number;
  label?: string;
}) {
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <div>
      {label && (
        <div className="flex items-center justify-between text-xs text-fg-muted mb-1.5">
          <span>{label}</span>
          <span>
            {done} of {total} · {pct}%
          </span>
        </div>
      )}
      <div className="h-1.5 bg-bg-elevated rounded-full overflow-hidden border border-border">
        <div
          className="h-full bg-accent transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}