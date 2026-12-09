import { getFixtureFeedForDate } from "@/services/football/fixtures.service";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const date = new URL(request.url).searchParams.get("date");
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return Response.json(
      { kind: "error", message: "Choose a valid date in YYYY-MM-DD format." },
      { status: 400 },
    );
  }

  const result = await getFixtureFeedForDate(date);
  return Response.json(result, { status: result.kind === "error" ? 502 : 200 });
}
