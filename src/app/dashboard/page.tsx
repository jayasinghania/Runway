import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { computeDayNumber, todayISO, formatDateLong } from "@/lib/date";
import {
  getDsaForDay,
  getDsaTotals,
  getSuggestedCsTopic,
} from "@/lib/queries";
import { DsaProblemCard } from "@/components/dsa-problem-card";
import { DayHeader } from "@/components/day-header";
import { ProgressBar } from "@/components/progress-bar";
import { CsSuggestionCard } from "@/components/cs-suggestion-card";
import { CalendarClock, Trophy, PartyPopper } from "lucide-react";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("start_date")
    .eq("id", user.id)
    .single();

  if (!profile?.start_date) redirect("/onboarding");

  const dayNumber = computeDayNumber(profile.start_date);

  // Pre-Day-1: user hasn't reached start date yet
  if (dayNumber < 1) {
    return <PreStartState startDate={profile.start_date} dayNumber={dayNumber} />;
  }

  // Post-Day-56: plan is complete
  if (dayNumber > 56) {
    const totals = await getDsaTotals(user.id);
    return <CompletionState totals={totals} />;
  }

  // Normal case: show today's plan
  const [problems, totals, csTopic] = await Promise.all([
    getDsaForDay(user.id, dayNumber),
    getDsaTotals(user.id),
    getSuggestedCsTopic(user.id),
  ]);

  const doneToday = problems.filter((p) => p.status === "Done").length;
  const totalToday = problems.length;
  const allDone = totalToday > 0 && doneToday === totalToday;

  // Assume first problem's pattern/week represents the day
  const pattern = problems[0]?.pattern ?? "";
  const weekNumber = problems[0]?.week_number ?? 1;

  return (
    <div className="space-y-10">
      <DayHeader
        dayNumber={dayNumber}
        weekNumber={weekNumber}
        pattern={pattern}
        todayDate={todayISO()}
      />

      {/* Today's progress */}
      <div className="border border-border rounded-lg p-5 bg-bg-elevated">
        <ProgressBar
          done={doneToday}
          total={totalToday}
          label="Today's progress"
        />
        <div className="mt-4 pt-4 border-t border-border">
          <ProgressBar
            done={totals.done}
            total={totals.total}
            label="Overall DSA progress"
          />
        </div>
      </div>

      {/* Problem cards */}
      <section>
        <h2 className="text-xs font-medium text-fg-muted uppercase tracking-wider mb-4">
          Today's Problems ({totalToday})
        </h2>
        <div className="space-y-3">
          {problems.map((p) => (
            <DsaProblemCard key={p.id} problem={p} />
          ))}
        </div>
      </section>

      {/* Reward: if all done, show CS suggestion */}
      {allDone && csTopic && (
        <section>
          <div className="border border-emerald-500/20 bg-emerald-500/5 rounded-lg p-4 mb-4 flex items-center gap-3">
            <PartyPopper className="w-5 h-5 text-emerald-400 shrink-0" />
            <div>
              <div className="text-emerald-400 font-medium text-sm">
                Today's DSA done.
              </div>
              <div className="text-fg-muted text-xs">
                Momentum time — one CS fundamentals topic to keep the streak.
              </div>
            </div>
          </div>
          <CsSuggestionCard topic={csTopic} />
        </section>
      )}

      {/* If not all done, still surface CS as optional */}
      {!allDone && csTopic && (
        <section>
          <h2 className="text-xs font-medium text-fg-muted uppercase tracking-wider mb-4">
            Also on your radar
          </h2>
          <CsSuggestionCard topic={csTopic} />
        </section>
      )}
    </div>
  );
}

function PreStartState({
  startDate,
  dayNumber,
}: {
  startDate: string;
  dayNumber: number;
}) {
  const daysUntilStart = Math.abs(dayNumber - 1);
  return (
    <div className="max-w-lg mx-auto text-center pt-12">
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent/10 border border-accent/20 mb-6">
        <CalendarClock className="w-6 h-6 text-accent" />
      </div>
      <h1 className="text-3xl font-semibold mb-3">You're set.</h1>
      <p className="text-fg-muted mb-6">
        Your plan starts on{" "}
        <span className="text-fg font-medium">
          {formatDateLong(startDate)}
        </span>
        — that's{" "}
        <span className="text-fg font-medium">
          {daysUntilStart} {daysUntilStart === 1 ? "day" : "days"}
        </span>{" "}
        from today. Rest up. Day 1 will be waiting for you.
      </p>
    </div>
  );
}

function CompletionState({
  totals,
}: {
  totals: { done: number; total: number };
}) {
  return (
    <div className="max-w-lg mx-auto text-center pt-12">
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-amber-500/10 border border-amber-500/20 mb-6">
        <Trophy className="w-6 h-6 text-amber-400" />
      </div>
      <h1 className="text-3xl font-semibold mb-3">Plan complete.</h1>
      <p className="text-fg-muted mb-8">
        You completed{" "}
        <span className="text-fg font-medium">{totals.done}</span> of{" "}
        {totals.total} problems across 56 days. That's the whole plan. Take a
        breather.
      </p>
    </div>
  );
}