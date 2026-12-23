import { env } from "../config/env.js";

interface GoogleReviewApiItem {
  author_name: string;
  profile_photo_url?: string;
  rating: number;
  relative_time_description: string;
  text: string;
}

interface GoogleApiResponse {
  status: string;
  result?: {
    rating?: number;
    user_ratings_total?: number;
    reviews?: GoogleReviewApiItem[];
  };
}

interface FormattedReviews {
  averageRating: number;
  totalReviews: number;
  reviews: Array<{
    id: string;
    authorName: string;
    authorPhotoUrl?: string;
    rating: number;
    relativeTimeDescription: string;
    text: string;
  }>;
}

interface CachedData {
  timestamp: number;
  data: FormattedReviews;
}

const CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 horas em memória
let memoryCache: CachedData | null = null;

export class GooglePlacesService {
  public static async getPlaceReviews(): Promise<FormattedReviews | null> {
    const now = Date.now();

    // 1. Retorna do cache se válido
    if (memoryCache && now - memoryCache.timestamp < CACHE_TTL_MS) {
      return memoryCache.data;
    }

    // 2. Se não houver chave cadastrada, retorna null para ativar fallback
    if (!env.GOOGLE_PLACES_API_KEY || !env.GOOGLE_PLACE_ID) {
      return null;
    }

    // 3. Chamada à API Oficial do Google Places
    const fields = "rating,user_ratings_total,reviews";
    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${env.GOOGLE_PLACE_ID}&fields=${fields}&language=pt-BR&key=${env.GOOGLE_PLACES_API_KEY}`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Erro na Google Places API: ${response.statusText}`);
    }

    const payload = (await response.json()) as GoogleApiResponse;
    if (payload.status !== "OK" || !payload.result) {
      throw new Error(`Status de erro do Google: ${payload.status}`);
    }

    const formattedData: FormattedReviews = {
      averageRating: payload.result.rating ?? 5.0,
      totalReviews: payload.result.user_ratings_total ?? 0,
      reviews: (payload.result.reviews || []).map((r, idx) => ({
        id: `g-rev-${idx}`,
        authorName: r.author_name,
        authorPhotoUrl: r.profile_photo_url,
        rating: r.rating,
        relativeTimeDescription: r.relative_time_description,
        text: r.text,
      })),
    };

    // Atualiza Cache
    memoryCache = {
      timestamp: now,
      data: formattedData,
    };

    return formattedData;
  }
}
