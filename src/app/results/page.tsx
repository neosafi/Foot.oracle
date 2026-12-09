import type { Metadata } from "next";
import { ResultsDashboard } from "@/components/results/ResultsDashboard";
import { getFixtureFeedWindow } from "@/services/football/fixtures.service";
import { toCasablancaDateKey } from "@/services/football/normalizers";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Football Results",
  description: "Live football results and verified match details from API-Football.",
  alternates: { canonical: "/results" },
};

export default async function ResultsPage() {
  const centerDate = toCasablancaDateKey(new Date()) ?? new Date().toISOString().slice(0, 10);
  const initialResult = await getFixtureFeedWindow(centerDate);

  return <ResultsDashboard centerDate={centerDate} initialResult={initialResult} />;
}
