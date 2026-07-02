"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Sparkles, Trophy, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

type Message = { role: "user" | "assistant"; content: string };

const verdictStyles: Record<string, string> = {
  Weak: "bg-rose-500/10 text-rose-400 border-rose-500/20",
  OK: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  Strong: "bg-sky-500/10 text-sky-400 border-sky-500/20",
  "Interview-ready": "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
};

export function QuizChat({
  topicId,
  topicTitle,
}: {
  topicId: number;
  topicTitle: string;
}) {
  const [open, setOpen] = useState(false);
  const [sessionId, setSessionId] = useState<string | undefined>(undefined);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [verdict, setVerdict] = useState<string | undefined>();
  const [feedback, setFeedback] = useState<string | undefined>();
  const [error, setError] = useState<string | undefined>();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, verdict]);

  async function sendTurn(userMessage: string) {
    setLoading(true);
    setError(undefined);
    try {
      const res = await fetch("/api/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, topicId, userMessage }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");

      setSessionId(data.sessionId);

      // Strip verdict/feedback tags from displayed message
      const displayMessage = data.assistantMessage
        .replace(/<verdict>.*?<\/verdict>/g, "")
        .replace(/<feedback>[\s\S]*?<\/feedback>/g, "")
        .trim();

      setMessages((prev) => {
        const next = [...prev];
        if (userMessage) next.push({ role: "user", content: userMessage });
        if (displayMessage) next.push({ role: "assistant", content: displayMessage });
        return next;
      });

      if (data.isComplete) {
        setVerdict(data.verdict);
        setFeedback(data.feedback);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  function handleStart() {
    setOpen(true);
    // First turn: send empty user message to trigger Claude's opening question
    sendTurn("");
  }

  function handleSend() {
    if (!input.trim() || loading) return;
    const message = input.trim();
    setInput("");
    sendTurn(message);
  }

  function handleReset() {
    setOpen(false);
    setSessionId(undefined);
    setMessages([]);
    setInput("");
    setLoading(false);
    setVerdict(undefined);
    setFeedback(undefined);
    setError(undefined);
  }

  if (!open) {
    return (
      <button
        onClick={handleStart}
        className="w-full border border-accent/30 bg-accent/5 hover:bg-accent/10 rounded-lg p-5 transition group text-left"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5 text-accent" />
          </div>
          <div className="flex-1">
            <div className="font-medium text-fg mb-0.5">Quiz me on this</div>
            <div className="text-sm text-fg-muted">
              Claude interviews you like a real interviewer. ~5 min.
            </div>
          </div>
        </div>
      </button>
    );
  }

  return (
    <div className="border border-border rounded-lg bg-bg-elevated overflow-hidden">
      {/* Header */}
      <div className="border-b border-border px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-accent" />
          <span className="text-sm font-medium">Interviewing on: {topicTitle}</span>
        </div>
        <button
          onClick={handleReset}
          className="text-xs text-fg-muted hover:text-fg transition inline-flex items-center gap-1"
        >
          <RefreshCw className="w-3 h-3" />
          Reset
        </button>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="p-4 max-h-[500px] overflow-y-auto space-y-4">
        {messages.length === 0 && loading && (
          <div className="text-sm text-fg-muted italic">Claude is thinking of a question…</div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={cn("flex gap-3", m.role === "user" && "flex-row-reverse")}>
            <div
              className={cn(
                "shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium",
                m.role === "assistant"
                  ? "bg-accent/20 text-accent"
                  : "bg-bg text-fg-muted border border-border"
              )}
            >
              {m.role === "assistant" ? "C" : "You"}
            </div>
            <div
              className={cn(
                "rounded-lg px-3.5 py-2.5 text-sm leading-relaxed max-w-[80%]",
                m.role === "assistant"
                  ? "bg-bg text-fg border border-border"
                  : "bg-accent/10 text-fg border border-accent/20"
              )}
            >
              {m.content}
            </div>
          </div>
        ))}

        {loading && messages.length > 0 && (
          <div className="flex gap-3">
            <div className="shrink-0 w-7 h-7 rounded-full bg-accent/20 text-accent flex items-center justify-center text-xs font-medium">
              C
            </div>
            <div className="text-sm text-fg-muted italic pt-1.5">Thinking…</div>
          </div>
        )}

        {verdict && (
          <div className="border-t border-border pt-4 mt-4">
            <div className="flex items-center gap-2 mb-3">
              <Trophy className="w-4 h-4 text-accent" />
              <span className="text-xs uppercase tracking-wider text-fg-muted">
                Interview complete
              </span>
            </div>
            <div className="mb-3">
              <span
                className={cn(
                  "inline-block px-3 py-1 rounded text-sm font-medium border",
                  verdictStyles[verdict] ?? verdictStyles["OK"]
                )}
              >
                Verdict: {verdict}
              </span>
            </div>
            {feedback && (
              <p className="text-sm text-fg leading-relaxed">{feedback}</p>
            )}
          </div>
        )}

        {error && (
          <div className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-md px-3 py-2">
            {error}
          </div>
        )}
      </div>

      {/* Input */}
      {!verdict && (
        <div className="border-t border-border p-3 flex gap-2">
          <input
            type="text"
            placeholder="Type your answer…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            disabled={loading}
            className="flex-1 bg-bg border border-border focus:border-accent px-3 py-2 rounded-md outline-none text-fg placeholder:text-fg-subtle text-sm transition disabled:opacity-50"
          />
          <button
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="bg-accent text-accent-fg px-3 py-2 rounded-md hover:bg-accent-hover transition disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}