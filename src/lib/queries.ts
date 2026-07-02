import { createClient } from "@/lib/supabase/server";
import type {
  DsaProblem,
  DsaProgress,
  CsTopic,
  CsProgress,
} from "@/lib/database.types";

export type DsaProblemWithProgress = DsaProblem & {
  status: DsaProgress["status"];
};

export type CsTopicWithProgress = CsTopic & {
  status: CsProgress["status"];
};

/** Get today's DSA problems for the given day number, with the user's progress merged. */
export async function getDsaForDay(
  userId: string,
  dayNumber: number
): Promise<DsaProblemWithProgress[]> {
  const supabase = await createClient();

  const { data: problems, error } = await supabase
    .from("dsa_problems")
    .select("*")
    .eq("day_number", dayNumber)
    .order("position", { ascending: true });

  if (error || !problems) return [];

  const problemIds = problems.map((p) => p.id);
  const { data: progress } = await supabase
    .from("dsa_progress")
    .select("*")
    .eq("user_id", userId)
    .in("problem_id", problemIds);

  const progressMap = new Map(
    (progress ?? []).map((p) => [p.problem_id, p.status])
  );

  return problems.map((p) => ({
    ...p,
    status: (progressMap.get(p.id) ?? "Not started") as DsaProgress["status"],
  }));
}

/** Overall DSA progress counters (across the whole 56-day plan). */
export async function getDsaTotals(userId: string) {
  const supabase = await createClient();

  const { count: total } = await supabase
    .from("dsa_problems")
    .select("*", { count: "exact", head: true });

  const { count: done } = await supabase
    .from("dsa_progress")
    .select("*", { count: "exact", head: true })
    .eq("user_id", userId)
    .eq("status", "Done");

  return { total: total ?? 0, done: done ?? 0 };
}

/** Get a suggested CS topic for the user — first topic they haven't marked Comfortable. */
export async function getSuggestedCsTopic(
  userId: string
): Promise<CsTopicWithProgress | null> {
  const supabase = await createClient();

  const { data: topics } = await supabase
    .from("cs_topics")
    .select("*")
    .order("id", { ascending: true });

  if (!topics || topics.length === 0) return null;

  const topicIds = topics.map((t) => t.id);
  const { data: progress } = await supabase
    .from("cs_progress")
    .select("*")
    .eq("user_id", userId)
    .in("topic_id", topicIds);

  const progressMap = new Map(
    (progress ?? []).map((p) => [p.topic_id, p.status])
  );

  // Find first topic not Comfortable
  const next = topics.find((t) => {
    const status = progressMap.get(t.id) ?? "Not started";
    return status !== "Comfortable";
  });

  if (!next) return null;

  return {
    ...next,
    status: (progressMap.get(next.id) ?? "Not started") as CsProgress["status"],
  };
}

/** Get all DSA problems with the user's progress merged, sorted by day. */
export async function getAllDsaWithProgress(userId: string): Promise<DsaProblemWithProgress[]> {
  const supabase = await createClient();

  const { data: problems } = await supabase
    .from("dsa_problems")
    .select("*")
    .order("day_number", { ascending: true })
    .order("position", { ascending: true });

  if (!problems) return [];

  const { data: progress } = await supabase
    .from("dsa_progress")
    .select("*")
    .eq("user_id", userId);

  const progressMap = new Map((progress ?? []).map((p) => [p.problem_id, p.status]));

  return problems.map((p) => ({
    ...p,
    status: (progressMap.get(p.id) ?? "Not started") as DsaProgress["status"],
  }));
}

/** Get all CS topics with the user's progress merged. */
export async function getAllCsWithProgress(userId: string): Promise<CsTopicWithProgress[]> {
  const supabase = await createClient();

  const { data: topics } = await supabase
    .from("cs_topics")
    .select("*")
    .order("subject", { ascending: true })
    .order("position", { ascending: true });

  if (!topics) return [];

  const { data: progress } = await supabase
    .from("cs_progress")
    .select("*")
    .eq("user_id", userId);

  const progressMap = new Map((progress ?? []).map((p) => [p.topic_id, p.status]));

  return topics.map((t) => ({
    ...t,
    status: (progressMap.get(t.id) ?? "Not started") as CsProgress["status"],
  }));
}

/** Get a single CS topic with the user's progress. */
export async function getCsTopic(userId: string, topicId: number): Promise<CsTopicWithProgress | null> {
  const supabase = await createClient();

  const { data: topic } = await supabase
    .from("cs_topics")
    .select("*")
    .eq("id", topicId)
    .single();

  if (!topic) return null;

  const { data: progress } = await supabase
    .from("cs_progress")
    .select("status")
    .eq("user_id", userId)
    .eq("topic_id", topicId)
    .maybeSingle();

  return {
    ...topic,
    status: (progress?.status ?? "Not started") as CsProgress["status"],
  };
}