import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { getAllCsWithProgress } from "@/lib/queries";
import { CsExplorer } from "@/components/cs-explorer";

export default async function CsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const topics = await getAllCsWithProgress(user.id);
  return <CsExplorer topics={topics} />;
}