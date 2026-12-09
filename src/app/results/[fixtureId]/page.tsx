import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  FixtureDetailState,
  FixtureDetailsView,
} from "@/components/results/FixtureDetailsView";
import { getFixtureDetails } from "@/services/football/fixtures.service";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ fixtureId: string }>;
}): Promise<Metadata> {
  const { fixtureId } = await params;
  if (!/^[1-9]\d*$/.test(fixtureId)) {
    return { title: "Fixture not found", robots: { index: false, follow: false } };
  }
  const result = await getFixtureDetails(Number(fixtureId));
  if (result.kind !== "ready") {
    return {
      title: result.kind === "not-found" ? "Fixture not found" : "Fixture unavailable",
      robots: { index: false, follow: false },
    };
  }
  const { fixture } = result.details;
  return {
    title: `${fixture.home.name} vs ${fixture.away.name}`,
    description: `${fixture.league.name} match details: ${fixture.home.name} versus ${fixture.away.name}. Live score, events and statistics from API-Football.`,
    alternates: { canonical: `/results/${fixtureId}` },
  };
}

export default async function FixtureResultPage({
  params,
}: {
  params: Promise<{ fixtureId: string }>;
}) {
  const { fixtureId } = await params;
  if (!/^[1-9]\d*$/.test(fixtureId)) notFound();

  const numericId = Number(fixtureId);
  if (!Number.isSafeInteger(numericId)) notFound();

  const result = await getFixtureDetails(numericId);
  if (result.kind === "not-found") notFound();
  if (result.kind !== "ready") return <FixtureDetailState result={result} />;

  return <FixtureDetailsView details={result.details} />;
}
