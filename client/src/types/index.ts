export interface GoogleReview {
  id: string;
  authorName: string;
  authorPhotoUrl?: string;
  rating: number;
  relativeTimeDescription: string;
  text: string;
}

export interface GooglePlaceRatingSummary {
  averageRating: number;
  totalReviews: number;
  reviews: GoogleReview[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  badge?: string;
  icon: string;
}

export interface FleetVehicle {
  id: string;
  title: string;
  category: "Plataforma Hidráulica" | "Pesados" | "Asa Delta" | "Subsolo";
  imageUrl: string;
  altText: string;
}
