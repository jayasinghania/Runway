import { Logo } from "@/components/logo";
import { SignOutButton } from "@/components/sign-out-button";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Sidebar } from "@/components/sidebar";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  return (
    <div className="min-h-screen">
      <nav className="border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Logo />
          <div className="flex items-center gap-4">
            <span className="text-sm text-fg-muted">{user.email}</span>
            <SignOutButton />
          </div>
        </div>
      </nav>
      <div className="flex max-w-6xl mx-auto">
        <Sidebar />
        <main className="flex-1 px-6 py-10">{children}</main>
      </div>
    </div>
  );
}