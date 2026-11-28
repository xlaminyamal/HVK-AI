import express from "express";
import OpenAI from "openai";
import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

dotenv.config();
const app = express();
const port = Number(process.env.PORT || 3000);
const here = path.dirname(fileURLToPath(import.meta.url));

app.set("trust proxy", 1);
app.use(express.json({ limit: "20kb" }));

// Limite de base pour réduire les abus sur le service IA public.
const requestCounts = new Map();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 10;
app.use("/api/", (req, res, next) => {
  const now = Date.now();
  const ip = req.ip || req.socket.remoteAddress || "unknown";
  let entry = requestCounts.get(ip);
  if (!entry || now - entry.start > WINDOW_MS) entry = { start: now, count: 0 };
  entry.count += 1;
  requestCounts.set(ip, entry);
  if (entry.count > MAX_REQUESTS) return res.status(429).json({ error: "Trop de demandes. Réessaie dans 15 minutes." });
  next();
});
app.use(express.static(path.join(here, "public")));

app.post("/api/chat", async (req, res) => {
  const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";
  if (!message) return res.status(400).json({ error: "Écris un message." });
  if (message.length > 4000) return res.status(400).json({ error: "Message trop long." });
  if (!process.env.OPENAI_API_KEY) {
    return res.status(503).json({ error: "La clé API OpenAI n'est pas configurée sur le serveur." });
  }
  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const result = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      instructions: "Tu es HVK AI, assistant francophone clair et prudent. Aide pour le gaming et les devoirs. Pour les devoirs, explique étape par étape et encourage l'élève à réfléchir.",
      input: message,
      max_output_tokens: 700
    });
    res.json({ reply: result.output_text || "Je n'ai pas pu générer de réponse." });
  } catch (err) {
    console.error("Erreur API:", err?.message || err);
    res.status(500).json({ error: "Erreur du service IA. Vérifie la configuration de l'API." });
  }
});

app.listen(port, () => console.log(`HVK AI : http://localhost:${port}`));
