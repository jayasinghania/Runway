import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { getAllDsaWithProgress } from "@/lib/queries";
import { DsaExplorer } from "@/components/dsa-explorer";

export default async function DsaPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const problems = await getAllDsaWithProgress(user.id);
  return <DsaExplorer problems={problems} />;
}