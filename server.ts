import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON request body parser
  app.use(express.json());

  // Initialize Gemini API Client (Server-side)
  // Ensure the User-Agent header is set as required in gemini_api skill
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // API Route: Study assistant chat
  app.post("/api/gemini/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required." });
      }

      // Configure a rich system instruction summarizing researcher Kim Hyun-gi's report
      const systemInstruction = `
You are an expert Physics and Mathematics tutor assisting a student studying Quantum Mechanics, specifically the Variational Method (변분법) applied to a Harmonic Perturbation in an Infinite Potential Well (조화 섭동이 있는 무한 퍼텐셜 우물).
You are discussing the research report written by Student Kim Hyun-gi (김현기, 학번 30708), titled "L이 얼마나 작아질 때 가우시안 근사가 무너지는가? 변분법을 이용한 조화 섭동 무한 퍼텐셜 우물 분석" (Science Research Program 2024).

Report Context:
1. Well boundary is x = \\pm L/2, where Wave Function \\psi(\\pm L/2) must be 0.
2. Trial Wave Function: \\psi(x, \\alpha) = A(\\alpha) e^{-\\alpha x^2} where A(\\alpha) = (2\\alpha / \\pi)^{1/4}.
3. Note that this Pure Gaussian function doesn't perfectly satisfy \\psi(\\pm L/2) = 0, which is an approximation limit.
4. Analytical Energy expectation: E(\\alpha) = \\frac{\\hbar^2 \\alpha}{2m} + \\frac{m\\omega^2}{8\\alpha}. For \\hbar = m = \\omega = 1, E(\\alpha) = \\frac{\\alpha}{2} + \\frac{1}{8\\alpha}.
5. Minimizing energy gives optimal \\alpha_0 = \\frac{m\\omega}{2\\hbar} = 0.5, and minimum Energy E(\\alpha_0) = \\frac{1}{2}\\hbar\\omega = 0.5.
6. The critical well width where Gaussian approximation begins to break down is L_c = 0.5\\sigma, where \\sigma = \\frac{1}{\\sqrt{2\\alpha_0}} = 1.0 is the Gaussian characteristic width. When L < L_c (L < 0.5\\sigma), the boundary condition effects override the stabilization and the approximation error exceeds 5%, collapsing rapidly. For L \\geq \\sigma, the error stays well under 5%.

Please answer the user's questions about this physics topic, the mathematical steps, or the simulation in Korean, friendly, and logically. Encourage scientific inquiry!
`;

      // Simple conversational prompt construction
      let prompt = message;
      if (history && history.length > 0) {
        let historyContext = "Previous conversation history:\n";
        history.forEach((h: { sender: string; text: string }) => {
          historyContext += `${h.sender === "user" ? "User" : "Assistant"}: ${h.text}\n`;
        });
        prompt = `${historyContext}\nUser's new message: ${message}\nPlease reply to this new message directly.`;
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini API error:", error);
      res.status(500).json({ error: error?.message || "Internal server error during AI synthesis." });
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
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
