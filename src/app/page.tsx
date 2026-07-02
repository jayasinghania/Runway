import Link from "next/link";
import { Logo } from "@/components/logo";
import { ArrowRight, Code2, BookOpen, Layers, Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-5 max-w-6xl mx-auto">
        <Logo />
        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="text-sm text-fg-muted hover:text-fg transition"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="text-sm bg-accent text-accent-fg px-4 py-2 rounded-md hover:bg-accent-hover transition font-medium"
          >
            Start prepping
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-32 text-center">
        <div className="inline-flex items-center gap-2 text-xs text-fg-muted bg-bg-elevated border border-border rounded-full px-3 py-1 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          Built by an engineer prepping for FAANG
        </div>
        <h1 className="text-5xl md:text-6xl font-semibold tracking-tight leading-[1.05] mb-6">
          Structured prep for
          <br />
          <span className="text-accent">FAANG interviews.</span>
        </h1>
        <p className="text-lg text-fg-muted max-w-2xl mx-auto mb-10">
          A 56-day DSA plan, 75 CS fundamentals topics, system design practice, and
          Claude-powered quizzes — in one focused workspace. No motivation posts, no
          course upsells.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 bg-accent text-accent-fg px-5 py-3 rounded-md hover:bg-accent-hover transition font-medium"
          >
            Start your 56-day plan <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/login"
            className="px-5 py-3 rounded-md border border-border hover:border-border-strong transition text-fg"
          >
            Log in
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 pb-32 grid md:grid-cols-2 gap-6">
        <Feature
          icon={<Code2 className="w-5 h-5 text-accent" />}
          title="56-day DSA plan"
          body="~130 LeetCode problems, grouped into the 18 patterns that cover 95% of coding rounds. Daily view based on your start date."
        />
        <Feature
          icon={<BookOpen className="w-5 h-5 text-accent" />}
          title="CS fundamentals, deep"
          body="75 subtopics across Complexity, OS, DBMS, Networks, and OOP. What to know, common questions, resource pointers."
        />
        <Feature
          icon={<Layers className="w-5 h-5 text-accent" />}
          title="System design + behavioral"
          body="18 practice questions, building blocks reference, latency numbers, and a story bank for the behavioral round."
        />
        <Feature
          icon={<Sparkles className="w-5 h-5 text-accent" />}
          title="Claude-powered quizzes"
          body="Pick a topic. Claude interviews you, evaluates your answer, and follows up like a real interviewer."
        />
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="max-w-6xl mx-auto px-6 py-8 flex items-center justify-between text-sm text-fg-subtle">
          <div>© {new Date().getFullYear()} Runway</div>
          <Logo size="sm" />
        </div>
      </footer>
    </div>
  );
}

function Feature({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <div className="border border-border rounded-lg p-6 bg-bg-elevated hover:border-border-strong transition">
      <div className="mb-4">{icon}</div>
      <h3 className="text-fg font-medium mb-2">{title}</h3>
      <p className="text-fg-muted text-sm leading-relaxed">{body}</p>
    </div>
  );
}