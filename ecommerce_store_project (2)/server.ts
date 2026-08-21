import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Direct ZIP download endpoint for browsers and external downloaders
app.get(["/ecommerce_store_project.zip", "/api/download-zip", "/download.zip"], (req, res) => {
  const zipPath = path.join(process.cwd(), "public", "ecommerce_store_project.zip");
  res.download(zipPath, "ecommerce_store_project.zip", (err) => {
    if (err) {
      // Fallback to root zip if public is missing
      const rootZipPath = path.join(process.cwd(), "ecommerce_store_project.zip");
      res.download(rootZipPath, "ecommerce_store_project.zip");
    }
  });
});

// API route for Amazon Rufus AI Shopping Assistant
app.post("/api/assistant", async (req, res) => {
  try {
    const { message, products } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey) {
      try {
        const ai = new GoogleGenAI({ apiKey });
        
        const systemPrompt = `You are "Amazon Rufus", an helpful, friendly, and expert AI Shopping Assistant for an Amazon-style store.
Your goal is to assist customers with product recommendations, comparisons, detailed specs, gift ideas, and purchasing advice.

The current store catalog contains the following 5 products:
${JSON.stringify(products || [], null, 2)}

Instructions:
1. Provide helpful, concise, customer-focused advice.
2. Recommend specific products from the store catalog when relevant.
3. Highlight key features, discounts, Prime availability, and customer star ratings.
4. If asked to compare items, highlight key pros/cons clearly.
5. Format your response cleanly using bullet points or markdown when appropriate.`;

        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: [
            {
              role: "user",
              parts: [{ text: `${systemPrompt}\n\nCustomer Question: ${message}` }]
            }
          ]
        });

        const replyText = response.text || "I'm sorry, I couldn't process your request right now. How else can I help you with our Amazon products today?";
        
        return res.json({ reply: replyText });
      } catch (geminiError: any) {
        console.error("Gemini API error:", geminiError);
        // Fall back gracefully
      }
    }

    // Fallback response generator if Gemini key is missing or fails
    const lowerMsg = message.toLowerCase();
    let fallbackReply = "I am Rufus, your AI Shopping Assistant! I can help you find products, compare specs, check Prime deals, or pick the perfect gift.";

    if (lowerMsg.includes("headphone") || lowerMsg.includes("sound") || lowerMsg.includes("noise")) {
      fallbackReply = "The **UltraTech SoundPro Wireless ANC Headphones** ($249.99 - 24% OFF) is our top choice for audio! It features 60-hour battery life, active noise cancellation, and high-fidelity spatial audio. Perfect for travel or work!";
    } else if (lowerMsg.includes("watch") || lowerMsg.includes("fitness") || lowerMsg.includes("heart")) {
      fallbackReply = "Check out the **NovaFit Smartwatch Pro 2** ($179.99)! It has a 1.43-inch AMOLED display, 24/7 heart rate & SpO2 tracking, multi-sport GPS, and a 14-day battery life.";
    } else if (lowerMsg.includes("coffee") || lowerMsg.includes("espresso") || lowerMsg.includes("brew")) {
      fallbackReply = "Coffee lovers adore the **AeroBrew Barista Precision Espresso Machine** ($349.00)! It comes with a built-in conical burr grinder, 15-bar Italian pump, and microfoam steam wand for café-quality drinks.";
    } else if (lowerMsg.includes("tablet") || lowerMsg.includes("drawing") || lowerMsg.includes("screen")) {
      fallbackReply = "The **Lumina Tab 11 Ultra OLED Tablet** ($499.99) features a 120Hz 2.8K display, 256GB storage, quad stereo speakers, and includes a pressure-sensitive precision stylus!";
    } else if (lowerMsg.includes("chair") || lowerMsg.includes("desk") || lowerMsg.includes("office") || lowerMsg.includes("back")) {
      fallbackReply = "For ergonomic office comfort, the **EcoPulse Ergonomic Mesh Executive Chair** ($199.50) offers dynamic adaptive lumbar support, 3D armrests, and breathable mesh.";
    } else if (lowerMsg.includes("deal") || lowerMsg.includes("discount") || lowerMsg.includes("sale") || lowerMsg.includes("best")) {
      fallbackReply = "All 5 of our products currently feature **Limited Time Deals with up to 24% OFF** and FREE One-Day Delivery with Prime! Check out the UltraTech Headphones (24% OFF) or EcoPulse Chair (23% OFF).";
    }

    return res.json({ reply: fallbackReply });

  } catch (error: any) {
    console.error("Assistant API Error:", error);
    res.status(500).json({ error: "Failed to generate assistant response" });
  }
});

// Start Vite middleware or static serving
async function startServer() {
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
    console.log(`Amazon Store Server running at http://localhost:${PORT}`);
  });
}

startServer();
