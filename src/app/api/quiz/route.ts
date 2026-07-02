import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { createClient } from "@/lib/supabase/server";

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

type Message = { role: "user" | "assistant"; content: string };

const SYSTEM_PROMPT = (topicTitle: string, whatToKnow: string, questions: string) => `
You are a technical interviewer at a top tech company (Google, Meta, Amazon).
You're conducting a focused 5-8 minute interview on a specific CS fundamentals topic.

**Topic**: ${topicTitle}
**What the candidate should know**: ${whatToKnow}
**Common questions on this topic**: ${questions}

Your job:

1. Ask ONE focused question at a time. Start with a fundamental question, then progressively go deeper based on the candidate's answer.
2. Do NOT dump everything at once. Do NOT lecture. Ask, listen, ask a follow-up.
3. If they give a vague answer, push back kindly: "Can you be more specific?" or "What do you mean by X?"
4. If they get something wrong, don't just say "wrong" — probe why they think that, then correct gently.
5. If they clearly know the topic cold, escalate to harder / real-world questions.
6. After ~4-6 exchanges, you MUST end the interview with a final evaluation.

**How to end the interview**:
When you're ready to conclude (usually after 4-6 exchanges), respond with EXACTLY this format and nothing else:

<verdict>Weak|OK|Strong|Interview-ready</verdict>
<feedback>2-3 sentences of specific, actionable feedback. What they got right, what they need to work on, one concrete next step.</feedback>

Do not include any other text when giving the verdict.

**Tone**: professional, direct, warm. You're rooting for them. But you're honest.
`.trim();

export async function POST(req: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });

  const body = await req.json();
  const { sessionId, topicId, userMessage } = body as {
    sessionId?: string;
    topicId: number;
    userMessage: string;
  };

  // Load topic
  const { data: topic } = await supabase
    .from("cs_topics")
    .select("*")
    .eq("id", topicId)
    .single();

  if (!topic) return NextResponse.json({ error: "Topic not found" }, { status: 404 });

  // Load or create session
  let session;
  let messages: Message[] = [];

  if (sessionId) {
    const { data } = await supabase
      .from("quiz_sessions")
      .select("*")
      .eq("id", sessionId)
      .eq("user_id", user.id)
      .single();
    session = data;
    messages = (session?.messages as Message[]) ?? [];
  }

  // If completed, don't allow more turns
  if (session?.completed_at) {
    return NextResponse.json({ error: "Session already completed" }, { status: 400 });
  }

  // Simple rate limit: max 15 messages per session
  if (messages.length >= 15) {
    return NextResponse.json({ error: "Max messages reached for this session" }, { status: 429 });
  }

  // Append user message. On the first turn, seed with a starter message so
  // Claude has something to respond to.
  if (userMessage) {
    messages.push({ role: "user", content: userMessage });
  } else if (messages.length === 0) {
    messages.push({
      role: "user",
      content: "I'm ready. Please ask me your first question on this topic.",
    });
  }

  // Call Claude
  const response = await anthropic.messages.create({
    model: "claude-sonnet-4-5",
    max_tokens: 1024,
    system: SYSTEM_PROMPT(topic.title, topic.what_to_know, topic.questions),
    messages: messages.map((m) => ({ role: m.role, content: m.content })),
  });

  const assistantText = response.content
    .filter((b) => b.type === "text")
    .map((b) => (b as { type: "text"; text: string }).text)
    .join("");

  messages.push({ role: "assistant", content: assistantText });

  // Detect verdict
  const verdictMatch = assistantText.match(/<verdict>(.*?)<\/verdict>/);
  const feedbackMatch = assistantText.match(/<feedback>([\s\S]*?)<\/feedback>/);
  const verdict = verdictMatch?.[1]?.trim();
  const feedback = feedbackMatch?.[1]?.trim();
  const isComplete = !!verdict;

  // Save session
  if (sessionId) {
    await supabase
      .from("quiz_sessions")
      .update({
        messages,
        final_verdict: verdict ?? null,
        final_feedback: feedback ?? null,
        completed_at: isComplete ? new Date().toISOString() : null,
      })
      .eq("id", sessionId)
      .eq("user_id", user.id);
  } else {
    const { data: newSession } = await supabase
      .from("quiz_sessions")
      .insert({
        user_id: user.id,
        topic_id: topicId,
        messages,
        final_verdict: verdict ?? null,
        final_feedback: feedback ?? null,
        completed_at: isComplete ? new Date().toISOString() : null,
      })
      .select()
      .single();
    session = newSession;
  }

  return NextResponse.json({
    sessionId: session?.id,
    assistantMessage: assistantText,
    verdict,
    feedback,
    isComplete,
    messageCount: messages.length,
  });
}