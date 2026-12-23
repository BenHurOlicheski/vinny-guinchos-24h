import express, { Request, Response } from "express";
import cors from "cors";
import { env } from "./config/env.js";
import { reviewsRouter } from "./routes/reviews.routes.js";

const app = express();
app.use(cors({ origin: "*" }));
app.use(express.json());

// Rota raiz informativa
app.get("/", (_req: Request, res: Response) => {
  res.send(`
    <div style="font-family: system-ui, sans-serif; background: #020617; color: #f8fafc; min-height: 100vh; display: flex; align-items: center; justify-content: center; text-align: center; padding: 20px;">
      <div style="max-width: 520px; border: 1px solid #1e293b; background: #0f172a; padding: 32px; border-radius: 16px; box-shadow: 0 10px 25px rgba(0,0,0,0.5);">
        <div style="font-size: 36px; margin-bottom: 12px;">🚨 API Guincho 24h Online</div>
        <p style="color: #94a3b8; font-size: 14px; margin-bottom: 24px;">Esta porta (<strong>3001</strong>) é o servidor de dados/API do backend.</p>
        <p style="color: #cbd5e1; font-size: 15px; margin-bottom: 24px;">Para visualizar a <strong>Landing Page com o design completo</strong>, acesse o Frontend na porta <strong>5173</strong>:</p>
        <a href="http://localhost:5173" style="display: inline-block; background: #f59e0b; color: #020617; font-weight: bold; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-size: 15px;">👉 Acessar Landing Page (http://localhost:5173)</a>
      </div>
    </div>
  `);
});

// Rotas de API
app.use("/api/reviews", reviewsRouter);

// Health check para monitoramento e deploy
app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({ status: "healthy", timestamp: new Date().toISOString() });
});

app.listen(Number(env.PORT), () => {
  console.log(`🚀 Servidor de auto socorro rodando na porta ${env.PORT}`);
});
