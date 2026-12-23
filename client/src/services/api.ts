import { GooglePlaceRatingSummary } from "../types";

const BACKEND_URL = import.meta.env.VITE_API_URL || (import.meta.env.PROD ? "" : "http://localhost:3001");

export async function fetchReviewsFromApi(): Promise<GooglePlaceRatingSummary | null> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3500); // 3.5s timeout

    const response = await fetch(`${BACKEND_URL}/api/reviews`, {
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (!response.ok) {
      return null;
    }

    const json = await response.json();
    if (json.status === "using_fallback" || !json.reviews) {
      return null;
    }

    return json as GooglePlaceRatingSummary;
  } catch {
    // Retorna null silenciosamente para ativar fallback gracioso local
    return null;
  }
}
