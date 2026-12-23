import { useState, useEffect } from "react";
import { GooglePlaceRatingSummary } from "../types";
import { fetchReviewsFromApi } from "../services/api";

const MOCK_REVIEWS: GooglePlaceRatingSummary = {
  averageRating: 4.9,
  totalReviews: 247,
  reviews: [
    {
      id: "rev-1",
      authorName: "Carlos Eduardo Mendes",
      rating: 5,
      relativeTimeDescription: "Há 2 dias",
      text: "Meu carro quebrou na rodovia às 23h. O guincho chegou em exatos 22 minutos. Motorista educado, caminhão plataforma impecável. Recomendo de olhos fechados!",
    },
    {
      id: "rev-2",
      authorName: "Mariana Souza",
      rating: 5,
      relativeTimeDescription: "Há 1 semana",
      text: "Excelente atendimento! Tive uma pane elétrica na garagem do prédio (subsolo apertado). Eles vieram com equipamento apropriado e retiraram o carro sem um arranhão.",
    },
    {
      id: "rev-3",
      authorName: "Roberto Alencar",
      rating: 5,
      relativeTimeDescription: "Há 2 semanas",
      text: "Preço justo e sem enrolação. Me informaram o valor pelo WhatsApp antes de saírem da base. Paguei no cartão. Nota 10!",
    },
  ],
};

export const useGoogleReviews = () => {
  const [data, setData] = useState<GooglePlaceRatingSummary>(MOCK_REVIEWS);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;

    async function loadReviews() {
      try {
        const liveData = await fetchReviewsFromApi();
        if (isMounted && liveData) {
          setData(liveData);
        }
      } catch (err) {
        console.warn("Utilizando avaliações em cache/mock:", err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    loadReviews();

    return () => {
      isMounted = false;
    };
  }, []);

  return { data, isLoading };
};
