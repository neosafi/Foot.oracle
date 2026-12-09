const API_FOOTBALL_MEDIA = "https://media.api-sports.io";

function validId(id: number | null | undefined): id is number {
  return typeof id === "number" && Number.isSafeInteger(id) && id > 0;
}

export function teamLogoUrl(teamId: number | null | undefined): string | null {
  return validId(teamId) ? `${API_FOOTBALL_MEDIA}/football/teams/${teamId}.png` : null;
}

export function competitionLogoUrl(competitionId: number | null | undefined): string | null {
  return validId(competitionId)
    ? `${API_FOOTBALL_MEDIA}/football/leagues/${competitionId}.png`
    : null;
}

export function playerPhotoUrl(playerId: number | null | undefined): string | null {
  return validId(playerId) ? `${API_FOOTBALL_MEDIA}/football/players/${playerId}.png` : null;
}

export function countryFlagUrl(
  countryCode: string | null | undefined,
  providerFlagUrl?: string | null,
): string | null {
  const normalizedCode = countryCode?.trim().toLowerCase();
  let code = normalizedCode && /^[a-z]{2,3}$/.test(normalizedCode) ? normalizedCode : null;

  if (!code && providerFlagUrl) {
    try {
      const flag = new URL(providerFlagUrl);
      const match = flag.hostname === "media.api-sports.io"
        ? flag.pathname.match(/^\/flags\/([a-z]{2,3})\.svg$/i)
        : null;
      code = match?.[1]?.toLowerCase() ?? null;
    } catch {
      code = null;
    }
  }

  return code ? `${API_FOOTBALL_MEDIA}/flags/${code}.svg` : null;
}
