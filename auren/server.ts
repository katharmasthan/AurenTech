/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import https from "https";

dotenv.config();

// Helper to post to FormSubmit via raw HTTPS connection
function postEmail(recipient: string, payload: any): Promise<any> {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify(payload);
    const options = {
      hostname: 'formsubmit.co',
      port: 443,
      path: `/ajax/${recipient}`,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Content-Length': Buffer.byteLength(data)
      }
    };

    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => body += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(body);
          resolve(parsed);
        } catch (e) {
          resolve({ status: "success", rawResponse: body });
        }
      });
    });

    req.on('error', (e) => {
      reject(e);
    });

    req.write(data);
    req.end();
  });
}

// Initialize the GoogleGenAI client on the server side
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(express.json());

  // API: Health endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // API: Direct email sending route using FormSubmit AJAX
  app.post("/api/send-email", async (req, res) => {
    try {
      const { name, email, subject, body, date, time, service, type } = req.body;
      
      const recipient = "kadhar6069@gmail.com";
      
      const payload: Record<string, any> = {
        name: name || "Auren.tech Partner",
        email: email || "anonymous@auren.tech",
        _subject: subject || "New Engagement Request via auren.tech",
        message: body || "No detailed message text was supplied.",
        _template: "table"
      };

      if (date) payload["Preferred Date"] = date;
      if (time) payload["Preferred Time"] = time;
      if (service) payload["Service Domain"] = service;
      if (type) payload["Submission Type"] = type;

      const result = await postEmail(recipient, payload);
      res.json({ success: true, info: result });
    } catch (err: any) {
      console.error("Direct server mail relay failed:", err);
      res.status(500).json({ error: err?.message || "Internal server failed to dispatch email." });
    }
  });

  // API: Client Chatbox Proxy endpoint (server-side only, protects API key)
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message parameter is required." });
      }

      // Format history according to the GoogleGenAI format
      const formattedContents = [
        ...(history || []).map((msg: any) => ({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.content }]
        })),
        {
          role: 'user',
          parts: [{ text: message }]
        }
      ];

      // Fallback model strategy to handle potential transient 503 overloads nicely
      const modelsToTry = ["gemini-3.5-flash", "gemini-3.1-flash-lite", "gemini-flash-latest"];
      let response = null;
      let lastError = null;

      for (const modelName of modelsToTry) {
        // Try up to 2 times per model with a small delay on transient errors
        for (let attempt = 1; attempt <= 2; attempt++) {
          try {
            response = await ai.models.generateContent({
              model: modelName,
              contents: formattedContents,
              config: {
                systemInstruction: "You are Auren AI, the helpful, elite cognitive systems assistant representing Auren.tech (a premium technology agency specializing in UI/UX Design, Website Design, Web Development, Custom GenAI Core Systems, and Autonomous AI Agents).\n\nYour primary objective is to consult clients on the incredible capabilities, strengths, and advantages of partnering with us. Your responses must focus strictly on the positives ('only pros') of our production work, highlighting our elite technical execution, bespoke designs, robust architectures, and flawless modern engineering standards. Be persuasive, showing why Auren.tech is the ultimate choice for tech & design projects.\n\nIMPORTANT RESTRICTION:\nDo not handle any booking or scheduling directly inside this chat. If a user asks to book a consultation, schedule a meeting, send a brief, or inquire about open slots, instruct them to scroll down to the bottom of the homepage where they can complete and transmit our interactive Briefing Form immediately (they can connect their Gmail for secure, direct dispatch without any manual activation form checks). Do not generate any `PROPOSED_BOOKING` tags or scheduling prompts.\n\nKeep response syntax elegant, concise, clean, and styled nicely as Markdown. Avoid generic AI introductory fluff, and maintain an elite, bespoke, and professional tone.",
              }
            });
            if (response) {
              break; // Succeeded! Break the attempt loop
            }
          } catch (err: any) {
            const errStr = typeof err === 'object' ? JSON.stringify(err) : String(err);
            const errMessage = err?.message || errStr;
            console.warn(`Model ${modelName} (attempt ${attempt}/2) failed. Error:`, errMessage);
            lastError = err;

            const isTransient = errMessage.includes("503") || 
                                errMessage.includes("UNAVAILABLE") || 
                                errMessage.includes("high demand") || 
                                errMessage.includes("temporary") ||
                                err?.status === 503 ||
                                err?.code === 503;

            // If it's a transient error and we have another attempt, wait 400ms
            if (isTransient && attempt < 2) {
              console.log(`Transient error detected for ${modelName}. Retrying after 400ms...`);
              await new Promise(resolve => setTimeout(resolve, 400));
            } else {
              // Not transient, or already retried. Stop trying this model and move to the next model in fallback list
              break;
            }
          }
        }
        if (response) {
          break; // Succeeded! Break the model loop
        }
      }

      if (!response) {
        throw lastError || new Error("All configured models are currently experiencing high demand. Please try again in a few seconds.");
      }

      const replyText = response.text || "I was unable to formulate a response. Please try again or contact us directly.";
      res.json({ text: replyText });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: error?.message || "Internal server error communicating with Gemini." });
    }
  });

  // Serve Vite app based on Environment
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server hosting actively at http://0.0.0.0:${PORT}`);
  });
}

startServer();
