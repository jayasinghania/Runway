import Link from "next/link";

export function Logo({ size = "md" }: { size?: "sm" | "md" }) {
  const text = size === "sm" ? "text-lg" : "text-xl";
  return (
    <Link
      href="/"
      className={`${text} font-semibold tracking-tight text-fg hover:opacity-80 transition`}
    >
      Runway<span className="text-accent">.</span>
    </Link>
  );
}