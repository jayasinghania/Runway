import { Flame, Calendar, ArrowRight } from "lucide-react";
import { formatDateShort } from "@/lib/date";

export function DayHeader({
  dayNumber,
  weekNumber,
  pattern,
  todayDate,
}: {
  dayNumber: number;
  weekNumber: number;
  pattern: string;
  todayDate: string;
}) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 text-sm text-fg-muted mb-3">
        <div className="inline-flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5" />
          {formatDateShort(todayDate)}
        </div>
        <span className="text-fg-subtle">·</span>
        <div className="inline-flex items-center gap-1.5 text-accent">
          <Flame className="w-3.5 h-3.5" />
          Day {dayNumber} of 56 · Week {weekNumber}
        </div>
      </div>
      <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mb-2">
        Today's focus: <span className="text-accent">{pattern}</span>
      </h1>
      <div className="flex items-center gap-1 text-sm text-fg-muted">
        Read the pattern signature, then work the problems below.
        <ArrowRight className="w-3.5 h-3.5" />
      </div>
    </div>
  );
}