import { createClient } from "@/lib/supabase/server";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import { getCsTopic } from "@/lib/queries";
import { CsStatusPicker } from "@/components/cs-status-picker";
import { QuizChat } from "@/components/quiz-chat";

export default async function CsTopicPage({ params }: { params: Promise<{ id: string }> }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { id } = await params;
  const topicId = parseInt(id, 10);
  if (isNaN(topicId)) notFound();

  const topic = await getCsTopic(user.id, topicId);
  if (!topic) notFound();

  return (
    <div className="max-w-3xl">
      <Link
        href="/cs"
        className="inline-flex items-center gap-1 text-sm text-fg-muted hover:text-fg transition mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        All CS Fundamentals
      </Link>

      <div className="mb-6">
        <div className="inline-flex items-center gap-1.5 text-xs text-fg-muted mb-3">
          <BookOpen className="w-3.5 h-3.5 text-accent" />
          {topic.subject}
        </div>
        <h1 className="text-3xl font-semibold tracking-tight mb-4">{topic.title}</h1>
        <CsStatusPicker topicId={topic.id} initialStatus={topic.status} />
      </div>

      <section className="mb-8">
        <h2 className="text-xs font-medium text-fg-muted uppercase tracking-wider mb-3">
          What you should be able to explain
        </h2>
        <div className="border border-border rounded-lg p-5 bg-bg-elevated">
          <p className="text-fg leading-relaxed">{topic.what_to_know}</p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xs font-medium text-fg-muted uppercase tracking-wider mb-3">
          Common interview questions
        </h2>
        <div className="border border-border rounded-lg p-5 bg-bg-elevated">
          <p className="text-fg leading-relaxed">{topic.questions}</p>
        </div>
      </section>

      {topic.resource && (
        <section>
          <h2 className="text-xs font-medium text-fg-muted uppercase tracking-wider mb-3">
            Resource pointer
          </h2>
          <div className="border border-border rounded-lg p-5 bg-bg-elevated flex items-center gap-3">
            <BookOpen className="w-4 h-4 text-accent shrink-0" />
            <span className="text-fg">{topic.resource}</span>
          </div>
        </section>
      )}
      <section className="mt-8">
        <h2 className="text-xs font-medium text-fg-muted uppercase tracking-wider mb-3">
          Practice with Claude
        </h2>
        <QuizChat topicId={topic.id} topicTitle={topic.title} />
      </section>
    </div>
  );
}