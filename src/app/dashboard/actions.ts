"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { DsaProgress, CsProgress } from "@/lib/database.types";

const DSA_STATES: DsaProgress["status"][] = [
  "Not started",
  "In progress",
  "Done",
  "Revisit",
];

const CS_STATES: CsProgress["status"][] = [
  "Not started",
  "Learning",
  "Comfortable",
  "Revisit",
];

/** Cycle a DSA problem's status forward one step. */
export async function cycleDsaStatus(
  problemId: number,
  currentStatus: DsaProgress["status"]
) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const idx = DSA_STATES.indexOf(currentStatus);
  const nextStatus = DSA_STATES[(idx + 1) % DSA_STATES.length];

  const { error } = await supabase.from("dsa_progress").upsert(
    {
      user_id: user.id,
      problem_id: problemId,
      status: nextStatus,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id,problem_id" }
  );

  if (error) return { error: error.message };

  revalidatePath("/dashboard");
  return { status: nextStatus };
}

/** Set a DSA problem to a specific status. */
export async function setDsaStatus(
  problemId: number,
  status: DsaProgress["status"]
) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const { error } = await supabase.from("dsa_progress").upsert(
    {
      user_id: user.id,
      problem_id: problemId,
      status,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id,problem_id" }
  );

  if (error) return { error: error.message };

  revalidatePath("/dashboard");
  return { status };
}

/** Set a CS topic's status. */
export async function setCsStatus(
  topicId: number,
  status: CsProgress["status"]
) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const { error } = await supabase.from("cs_progress").upsert(
    {
      user_id: user.id,
      topic_id: topicId,
      status,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id,topic_id" }
  );

  if (error) return { error: error.message };

  revalidatePath("/dashboard");
  return { status };
}