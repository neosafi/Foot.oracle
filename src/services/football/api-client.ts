import "server-only";

import type { ApiFootballEnvelope } from "./types";

const API_BASE_URL = "https://v3.football.api-sports.io";
const REQUEST_TIMEOUT_MS = 10_000;

export type ApiFootballErrorKind =
  | "configuration"
  | "rate-limit"
  | "network"
  | "provider"
  | "invalid-response";

export class ApiFootballError extends Error {
  readonly kind: ApiFootballErrorKind;
  readonly status?: number;

  constructor(message: string, kind: ApiFootballErrorKind, status?: number) {
    super(message);
    this.name = "ApiFootballError";
    this.kind = kind;
    this.status = status;
  }
}

export class ApiFootballClient {
  constructor(private readonly apiKey: string) {}

  async request<T>(
    endpoint: string,
    parameters: Record<string, string | number>,
    revalidate = 60,
  ): Promise<T> {
    const url = new URL(endpoint, API_BASE_URL);
    for (const [key, value] of Object.entries(parameters)) {
      url.searchParams.set(key, String(value));
    }

    let attempt = 0;
    while (attempt < 2) {
      try {
        const response = await fetch(url, {
          headers: { "x-apisports-key": this.apiKey },
          next: { revalidate },
          signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        });

        if (response.status === 429) {
          throw new ApiFootballError(
            "The football data provider is rate-limiting requests. Please wait briefly and retry.",
            "rate-limit",
            429,
          );
        }

        if (!response.ok) {
          const retryable = response.status >= 500;
          if (retryable && attempt === 0) {
            attempt += 1;
            await new Promise((resolve) => setTimeout(resolve, 350));
            continue;
          }
          throw new ApiFootballError(
            "The football data provider could not complete the request. Please try again.",
            "provider",
            response.status,
          );
        }

        let payload: ApiFootballEnvelope<T>;
        try {
          payload = (await response.json()) as ApiFootballEnvelope<T>;
        } catch {
          throw new ApiFootballError(
            "The football data provider returned an unreadable response.",
            "invalid-response",
          );
        }

        const errors = payload && typeof payload === "object" ? payload.errors : undefined;
        const errorText = Array.isArray(errors)
          ? errors.join(" ").toLowerCase()
          : typeof errors === "string"
            ? errors.toLowerCase()
            : errors && typeof errors === "object"
              ? Object.values(errors as Record<string, unknown>).join(" ").toLowerCase()
              : "";
        const hasProviderError =
          (Array.isArray(errors) && errors.length > 0) ||
          (typeof errors === "string" && errors.trim().length > 0) ||
          (errors && typeof errors === "object" && Object.keys(errors).length > 0);

        if (hasProviderError) {
          if (errorText.includes("limit") || errorText.includes("too many")) {
            throw new ApiFootballError(
              "The football data provider is rate-limiting requests. Please wait briefly and retry.",
              "rate-limit",
            );
          }
          throw new ApiFootballError(
            "The football data provider rejected the request. Check the API key and plan access.",
            "provider",
          );
        }
        if (!payload || !("response" in payload)) {
          throw new ApiFootballError(
            "The football data provider returned an unexpected response.",
            "invalid-response",
          );
        }

        return payload.response as T;
      } catch (error) {
        if (error instanceof ApiFootballError) throw error;
        if (attempt === 0) {
          attempt += 1;
          await new Promise((resolve) => setTimeout(resolve, 350));
          continue;
        }
        throw new ApiFootballError(
          "Live football data is temporarily unavailable. Please retry in a moment.",
          "network",
        );
      }
    }

    throw new ApiFootballError(
      "Live football data is temporarily unavailable. Please retry in a moment.",
      "network",
    );
  }
}

export function createApiFootballClient(): ApiFootballClient | null {
  const apiKey = process.env.API_FOOTBALL_KEY?.trim();
  return apiKey ? new ApiFootballClient(apiKey) : null;
}

export function getSafeApiErrorMessage(error: unknown): string {
  if (error instanceof ApiFootballError) return error.message;
  return "Live football data is temporarily unavailable. Please retry in a moment.";
}
