"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function setStartDate(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const startDate = formData.get("start_date") as string;

  if (!startDate) {
    return { error: "Please pick a start date." };
  }

  const { data, error } = await supabase
    .from("profiles")
    .upsert(
      {
        id: user.id,
        email: user.email,
        start_date: startDate,
      },
      { onConflict: "id" }
    )
    .select();

  if (error) {
    return { error: error.message };
  }

  if (!data || data.length === 0) {
    return { error: "Profile update returned no rows. Check RLS policies." };
  }

  revalidatePath("/", "layout");
  redirect("/dashboard");
}