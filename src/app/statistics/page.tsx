import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Statistics } from "@/components/sections/Statistics";

export const metadata: Metadata = {
  title: "Match Analysis",
  description: "Explore the match-analysis framework and demonstration probability distribution.",
  alternates: { canonical: "/statistics" },
};

export default function StatisticsPage() {
  return (
    <main className="pt-[68px]">
      <div className="container-shell pt-8">
        <Link href="/" className="flex items-center gap-2 text-xs text-[var(--muted)] hover:text-[var(--green)]"><ArrowLeft size={14}/>Back to overview</Link>
      </div>
      <Statistics />
    </main>
  );
}
