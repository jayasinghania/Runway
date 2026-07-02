"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import { StatusBadge } from "./status-badge";
import type { CsTopicWithProgress } from "@/lib/queries";
import { cn } from "@/lib/utils";

const SUBJECT_ORDER = [
  "Complexity & DS",
  "OOP & Patterns",
  "Databases",
  "Operating Systems",
  "Computer Networks",
];

export function CsExplorer({ topics }: { topics: CsTopicWithProgress[] }) {
  const [search, setSearch] = useState("");
  const [selectedSubject, setSelectedSubject] = useState<string>("All");

  const filtered = useMemo(() => {
    return topics.filter((t) => {
      if (selectedSubject !== "All" && t.subject !== selectedSubject) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return t.title.toLowerCase().includes(q) || t.what_to_know.toLowerCase().includes(q);
      }
      return true;
    });
  }, [topics, search, selectedSubject]);

  const grouped = useMemo(() => {
    const map = new Map<string, CsTopicWithProgress[]>();
    filtered.forEach((t) => {
      if (!map.has(t.subject)) map.set(t.subject, []);
      map.get(t.subject)!.push(t);
    });
    return SUBJECT_ORDER.filter((s) => map.has(s)).map((s) => [s, map.get(s)!] as const);
  }, [filtered]);

  const comfortableCount = topics.filter((t) => t.status === "Comfortable").length;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight mb-2">CS Fundamentals</h1>
        <p className="text-fg-muted">
          {comfortableCount} of {topics.length} comfortable · 5 subjects
        </p>
      </div>

      <div className="relative mb-4">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-fg-subtle" />
        <input
          type="text"
          placeholder="Search topics…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-3 py-2.5 bg-bg-elevated border border-border focus:border-accent rounded-md outline-none text-fg placeholder:text-fg-subtle transition"
        />
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {["All", ...SUBJECT_ORDER].map((subject) => (
          <button
            key={subject}
            onClick={() => setSelectedSubject(subject)}
            className={cn(
              "px-3 py-1 rounded text-xs font-medium border transition",
              selectedSubject === subject
                ? "bg-fg text-bg border-fg"
                : "bg-bg-elevated text-fg-muted border-border hover:border-border-strong"
            )}
          >
            {subject}
          </button>
        ))}
      </div>

      {grouped.length === 0 ? (
        <div className="text-center py-16 text-fg-muted">No topics match your search.</div>
      ) : (
        <div className="space-y-8">
          {grouped.map(([subject, list]) => (
            <section key={subject}>
              <h2 className="text-xs font-medium text-fg-muted uppercase tracking-wider mb-3">
                {subject} <span className="text-fg-subtle">({list.length})</span>
              </h2>
              <div className="space-y-2">
                {list.map((topic) => (
                  <Link
                    key={topic.id}
                    href={`/cs/${topic.id}`}
                    className="block border border-border rounded-lg p-4 bg-bg-elevated hover:border-border-strong transition group"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-medium text-fg">{topic.title}</h3>
                          <StatusBadge status={topic.status} />
                        </div>
                        <p className="text-sm text-fg-muted line-clamp-2">
                          {topic.what_to_know}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-fg-subtle group-hover:text-accent transition shrink-0 mt-1" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}