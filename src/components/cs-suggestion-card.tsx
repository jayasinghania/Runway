import Link from "next/link";
import { BookOpen, ArrowRight } from "lucide-react";
import { StatusBadge } from "./status-badge";
import type { CsTopicWithProgress } from "@/lib/queries";

export function CsSuggestionCard({ topic }: { topic: CsTopicWithProgress }) {
  return (
    <div className="border border-border rounded-lg p-5 bg-bg-elevated">
      <div className="flex items-center gap-2 text-xs text-fg-muted mb-3">
        <BookOpen className="w-3.5 h-3.5 text-accent" />
        Next CS fundamentals topic
      </div>
      <h3 className="font-medium text-fg mb-1">{topic.title}</h3>
      <div className="text-xs text-fg-subtle mb-3">{topic.subject}</div>
      <div className="mb-4">
        <StatusBadge status={topic.status} />
      </div>
      <p className="text-sm text-fg-muted mb-4 leading-relaxed line-clamp-3">
        {topic.what_to_know}
      </p>
      <Link
        href={`/cs/${topic.id}`}
        className="inline-flex items-center gap-1 text-sm text-accent hover:text-accent-hover transition"
      >
        Study this topic <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  );
}