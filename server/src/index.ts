import express, { Request, Response } from "express";
import cors from "cors";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { env } from "./config/env.js";
import { reviewsRouter } from "./routes/reviews.routes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors({ origin: "*" }));
app.use(express.json());

// Rotas de API
app.use("/api/reviews", reviewsRouter);

// Health check para monitoramento e deploy
app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({ status: "healthy", timestamp: new Date().toISOString() });
});

// Em produção (ex.: Hostinger), serve os arquivos estáticos do frontend (client/dist)
const clientDistPath = path.resolve(__dirname, "../../client/dist");
if (fs.existsSync(clientDistPath)) {
  app.use(express.static(clientDistPath));

  app.get("*", (_req: Request, res: Response) => {
    res.sendFile(path.join(clientDistPath, "index.html"));
  });
} else {
  // Fallback em desenvolvimento quando rodando sem build do client
  app.get("/", (_req: Request, res: Response) => {
    res.send(`
      <div style="font-family: system-ui, sans-serif; background: #000; color: #fff; min-height: 100vh; display: flex; align-items: center; justify-content: center; text-align: center; padding: 20px;">
        <div style="max-width: 520px; border: 2px solid #FFC400; background: #09090b; padding: 32px; border-radius: 16px;">
          <div style="font-size: 28px; font-weight: 900; margin-bottom: 12px; color: #FFC400;">🚨 API Vinny Guinchos 24h Online</div>
          <p style="color: #d4d4d8; font-size: 14px; margin-bottom: 24px;">Esta porta (<strong>${env.PORT}</strong>) é o servidor de API do backend.</p>
          <a href="http://localhost:5173" style="display: inline-block; background: #FFC400; color: #000; font-weight: 900; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-size: 15px;">👉 Acessar Landing Page (http://localhost:5173)</a>
        </div>
      </div>
    `);
  });
}

app.listen(Number(env.PORT), () => {
  console.log(`🚀 Servidor Vinny Guinchos rodando na porta ${env.PORT}`);
});
