import { Router, Request, Response } from "express";
import { GooglePlacesService } from "../services/googlePlaces.service.js";

export const reviewsRouter = Router();

reviewsRouter.get("/", async (_req: Request, res: Response) => {
  try {
    const reviews = await GooglePlacesService.getPlaceReviews();
    if (!reviews) {
      return res.status(200).json({ status: "using_fallback" });
    }
    return res.status(200).json(reviews);
  } catch (error: any) {
    console.error("Falha ao buscar reviews:", error?.message || error);
    return res.status(500).json({ error: "Falha ao obter avaliações do Google" });
  }
});
