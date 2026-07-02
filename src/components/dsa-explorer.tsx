"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { DsaProblemCard } from "./dsa-problem-card";
import type { DsaProblemWithProgress } from "@/lib/queries";
import { cn } from "@/lib/utils";

type Difficulty = "All" | "Easy" | "Medium" | "Hard";

export function DsaExplorer({ problems }: { problems: DsaProblemWithProgress[] }) {
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty>("All");
  const [selectedPattern, setSelectedPattern] = useState<string>("All");

  // Group by pattern
  const patterns = useMemo(() => {
    const set = new Set<string>();
    problems.forEach((p) => set.add(p.pattern));
    return ["All", ...Array.from(set)];
  }, [problems]);

  const filtered = useMemo(() => {
    return problems.filter((p) => {
      if (difficulty !== "All" && p.difficulty !== difficulty) return false;
      if (selectedPattern !== "All" && p.pattern !== selectedPattern) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const inTitle = p.title.toLowerCase().includes(q);
        const inNumber = p.lc_number?.toString().includes(q);
        const inPattern = p.pattern.toLowerCase().includes(q);
        if (!inTitle && !inNumber && !inPattern) return false;
      }
      return true;
    });
  }, [problems, difficulty, selectedPattern, search]);

  const groupedByPattern = useMemo(() => {
    const map = new Map<string, DsaProblemWithProgress[]>();
    filtered.forEach((p) => {
      if (!map.has(p.pattern)) map.set(p.pattern, []);
      map.get(p.pattern)!.push(p);
    });
    return Array.from(map.entries());
  }, [filtered]);

  const doneCount = problems.filter((p) => p.status === "Done").length;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight mb-2">All Problems</h1>
        <p className="text-fg-muted">
          {doneCount} of {problems.length} done · {problems.length - doneCount} remaining
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-fg-subtle" />
        <input
          type="text"
          placeholder="Search problems, LC number, or pattern…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-3 py-2.5 bg-bg-elevated border border-border focus:border-accent rounded-md outline-none text-fg placeholder:text-fg-subtle transition"
        />
      </div>

      {/* Difficulty filter */}
      <div className="flex flex-wrap gap-2 mb-4">
        {(["All", "Easy", "Medium", "Hard"] as Difficulty[]).map((d) => (
          <button
            key={d}
            onClick={() => setDifficulty(d)}
            className={cn(
              "px-3 py-1 rounded text-xs font-medium border transition",
              difficulty === d
                ? "bg-accent text-accent-fg border-accent"
                : "bg-bg-elevated text-fg-muted border-border hover:border-border-strong"
            )}
          >
            {d}
          </button>
        ))}
      </div>

      {/* Pattern chip filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {patterns.map((pattern) => (
          <button
            key={pattern}
            onClick={() => setSelectedPattern(pattern)}
            className={cn(
              "px-3 py-1 rounded text-xs font-medium border transition",
              selectedPattern === pattern
                ? "bg-fg text-bg border-fg"
                : "bg-bg-elevated text-fg-muted border-border hover:border-border-strong"
            )}
          >
            {pattern}
          </button>
        ))}
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-fg-muted">No problems match your filters.</div>
      ) : (
        <div className="space-y-8">
          {groupedByPattern.map(([pattern, list]) => (
            <section key={pattern}>
              <h2 className="text-xs font-medium text-fg-muted uppercase tracking-wider mb-3">
                {pattern} <span className="text-fg-subtle">({list.length})</span>
              </h2>
              <div className="space-y-3">
                {list.map((p) => <DsaProblemCard key={p.id} problem={p} />)}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}