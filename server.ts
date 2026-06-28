import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { fileURLToPath } from "url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Lazy initialization of Gemini API
let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is not set. Please configure it in the AI Studio Secrets panel.");
    }
    aiClient = new GoogleGenAI({ apiKey: key });
  }
  return aiClient;
}

// Helper: Exponential backoff retry for high demand / 503 errors
async function generateContentWithRetry(ai: GoogleGenAI, params: any, maxRetries = 4): Promise<any> {
  let attempt = 0;
  while (attempt <= maxRetries) {
    try {
      return await ai.models.generateContent(params);
    } catch (err: any) {
      attempt++;
      const msg = err?.message || JSON.stringify(err);
      const isOverloaded = msg.includes("503") || msg.includes("UNAVAILABLE") || msg.includes("high demand") || msg.includes("429");
      if (attempt > maxRetries || !isOverloaded) {
        throw err;
      }
      const delayMs = Math.min(1000 * Math.pow(2, attempt) + Math.random() * 500, 10000);
      console.warn(`[Gemini API] High demand spike (attempt ${attempt}/${maxRetries}). Retrying in ${Math.round(delayMs)}ms...`);
      await new Promise(res => setTimeout(res, delayMs));
    }
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // API Route: Health Check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", time: new Date().toISOString() });
  });

  // API Route: Magic Flyer Assist (AI Copy & Design Recommendation)
  app.post("/api/generate-flyer", async (req, res) => {
    try {
      const { prompt, eventType = "virtual" } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: "Prompt is required" });
      }

      const ai = getAIClient();
      const systemInstruction = `You are an expert event flyer designer and copywriter.
Given a rough user description of an event or program (virtual or physical), extract and generate engaging, professional flyer content and design tokens.
Respond ONLY with valid JSON matching this schema:
{
  "title": "Catchy, bold event headline (max 7 words)",
  "subtitle": "Engaging subtitle or brief value proposition (max 15 words)",
  "badge": "Short category tag e.g. 'LIVE MASTERCLASS', 'COMMUNITY MEETUP', 'VIRTUAL SUMMIT', 'WORKSHOP'",
  "date": "Clear date e.g. 'Saturday, Nov 15, 2026'",
  "time": "Time with timezone e.g. '5:00 PM PST / 8:00 PM EST'",
  "location": "Platform name or physical city/venue e.g. 'Google Meet Live' or 'Moscone Center, SF'",
  "platform": "One of: 'Zoom', 'Google Meet', 'Discord', 'YouTube', 'Twitch', 'Teams', 'Physical', 'Other'",
  "cta": "Action button text e.g. 'Register Free' or 'RSVP Now' or 'Join Discord'",
  "speakers": [
    { "name": "Full Name", "role": "Title & Company" }
  ],
  "themePreset": "One of: 'cyberpunk', 'minimal-sunset', 'bauhaus', 'corporate-blue', 'botanical', 'halftone-wave', 'neon-glass', 'monochrome-editorial'",
  "fontPairing": "One of: 'modern-sans', 'editorial-serif', 'tech-mono', 'grotesk-bold'",
  "socialCaption": "Ready-to-post Instagram/LinkedIn caption promoting the event (around 3 sentences with emojis)",
  "hashtags": ["#tag1", "#tag2", "#tag3", "#tag4"]
}`;

      const response = await generateContentWithRetry(ai, {
        model: "gemini-3.5-flash",
        contents: `Event description: "${prompt}"\nEvent type: ${eventType}\nGenerate flyer design structure and copy.`,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          temperature: 0.7,
        },
      });

      const responseText = response.text || "{}";
      const flyerData = JSON.parse(responseText);
      return res.json({ success: true, data: flyerData });
    } catch (err: any) {
      console.error("Error generating flyer:", err);
      const isBusy = (err?.message || "").includes("503") || (err?.message || "").includes("UNAVAILABLE") || (err?.message || "").includes("high demand");
      return res.status(isBusy ? 503 : 500).json({
        error: isBusy ? "Google AI model is experiencing momentary high demand. Please try clicking generate again in a few seconds." : (err.message || "Failed to generate flyer content"),
      });
    }
  });

  // API Route: Enhance Specific Text (Headline / Subtitle / CTA)
  app.post("/api/enhance-copy", async (req, res) => {
    try {
      const { text, field, style = "catchy" } = req.body;
      if (!text) {
        return res.status(400).json({ error: "Text is required" });
      }

      const ai = getAIClient();
      const prompt = `Rewrite this event flyer ${field}: "${text}".
Make it more ${style} (e.g. punchy, professional, exciting, minimalist).
Provide 3 distinct options as a JSON array of strings: ["Option 1", "Option 2", "Option 3"]`;

      const response = await generateContentWithRetry(ai, {
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.8,
        },
      });

      const options = JSON.parse(response.text || "[]");
      return res.json({ success: true, options });
    } catch (err: any) {
      console.error("Error enhancing copy:", err);
      const isBusy = (err?.message || "").includes("503") || (err?.message || "").includes("UNAVAILABLE") || (err?.message || "").includes("high demand");
      return res.status(isBusy ? 503 : 500).json({ 
        error: isBusy ? "AI model is currently busy. Please try again in a moment." : (err.message || "Failed to enhance copy") 
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
