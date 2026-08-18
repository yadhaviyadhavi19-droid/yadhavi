import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function generateSmartFallback(input: any) {
  const name = input.name?.trim() || "Trailblazer";
  const career = input.dreamCareer?.trim() || "Visionary Leader";
  const goal = input.biggestGoal?.trim() || "To revolutionize the world through creative innovation";
  const hobbies = input.hobbies && input.hobbies.length > 0 ? input.hobbies : ["Creative Exploration", "Deep Focus", "Future Building"];
  const places = input.placesTravelled && input.placesTravelled.length > 0 ? input.placesTravelled : ["Global Frontiers", "New Horizons"];
  const projects = input.projects && input.projects.length > 0 ? input.projects : ["Foundational Breakthroughs", "Architecting Solutions"];
  const achievements = input.achievements && input.achievements.length > 0 ? input.achievements : ["Pushed boundaries", "Mastered critical milestones"];

  const currentYear = new Date().getFullYear();
  const futureYear = currentYear + 7;

  return {
    archetype: {
      title: `The Cosmic ${career.split(" ")[0]} Architect`,
      description: `${name} represents a rare fusion of relentless determination and boundless curiosity, bridging past experiences into groundbreaking breakthroughs.`,
      dominantTrait: "Visionary Execution & Infinite Curiosity",
      rarityScore: "99.4%",
      element: "Chronos / Quantum Light",
    },
    personalizedQuote: `You don't have to become someone else. You only have to become the person you once imagined when looking up at the stars.`,
    futureManifesto: `Every city you have visited, every project you built with your hands, and every silent hurdle you overcame was not an accident—it was calibration. In ${futureYear}, you will stand at the intersection of ${career} and global transformation, proving that what started as a quiet ambition became the beacon others navigate by.`,
    futureCareerTitle: `Lead ${career} & Horizon Pioneer`,
    futureSummary: `Empowered by a passion for ${hobbies[0] || "innovation"} and rooted in the wisdom of ${places.length} journeys, ${name} is actively forging a legacy that redefines what is possible.`,
    timeline: [
      {
        stage: "TODAY",
        label: "The Catalyst",
        subtitle: "Grounding the Ambition",
        description: `Standing firmly with proven achievements like '${achievements[0] || "perseverance"}', preparing the launchpad.`,
        status: "completed",
        timeframe: `${currentYear}`,
        iconType: "today",
        milestoneDetail: `Core foundations solidified: ${projects.slice(0, 2).join(", ") || "Foundations built"}`,
      },
      {
        stage: "LEARNING",
        label: "Neural Expansion",
        subtitle: "Deep Domain Mastery",
        description: `Absorbing cutting-edge systems, assimilating global perspectives gathered from ${places.join(", ") || "diverse journeys"}.`,
        status: "active",
        timeframe: `${currentYear + 1} - ${currentYear + 2}`,
        iconType: "learning",
        milestoneDetail: "Mastering advanced toolsets and strategic foresight",
      },
      {
        stage: "BUILDING",
        label: "The Breakthrough Engine",
        subtitle: "Architecting the Core Solutions",
        description: `Translating initial projects like '${projects[0] || "first creations"}' into scalable, high-impact innovations.`,
        status: "upcoming",
        timeframe: `${currentYear + 2} - ${currentYear + 4}`,
        iconType: "building",
        milestoneDetail: `Expanding creative energy rooted in ${hobbies.join(", ")}`,
      },
      {
        stage: "GROWING",
        label: "The Multiplier Effect",
        subtitle: "Influence & Leadership Expansion",
        description: `Inspiring peers, expanding across frontiers, and achieving milestone targets for '${goal}'.`,
        status: "upcoming",
        timeframe: `${currentYear + 4} - ${currentYear + 6}`,
        iconType: "growing",
        milestoneDetail: "Leading collaborative initiatives and mentoring rising talents",
      },
      {
        stage: "ACHIEVING",
        label: "Peak Manifestation",
        subtitle: "Realizing the Ultimate Target",
        description: `Successfully clinching the crowning ambition: '${goal}'.`,
        status: "upcoming",
        timeframe: `${futureYear - 1}`,
        iconType: "achieving",
        milestoneDetail: "Global recognition and mission-critical milestones fulfilled",
      },
      {
        stage: "MY FUTURE SELF",
        label: "Transcendent Horizon",
        subtitle: `Master ${career}`,
        description: `Embodying the visionary future self who turned every past struggle into a permanent constellation of triumphs.`,
        status: "upcoming",
        timeframe: `${futureYear}+`,
        iconType: "future",
        milestoneDetail: `${name}, the person who proved the impossible true`,
      },
    ],
    superpower: "Hyper-Adaptive Spatial Synthesis & Unwavering Focus",
    cosmicCoordinates: {
      chronosYear: `${futureYear}`,
      destinyIndex: 98,
      innovationScore: 96,
      impactSector: `${career} / Global Impact`,
    },
    aiGenerated: false,
  };
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // AI Generation endpoint
  app.post("/api/future-vision", async (req, res) => {
    try {
      const { name, dreamCareer, biggestGoal, hobbies, placesTravelled, projects, achievements } = req.body;

      const ai = getGeminiClient();

      if (!ai) {
        // Return rich algorithmic fallback
        const fallbackData = generateSmartFallback(req.body);
        return res.json({ success: true, data: fallbackData, source: "algorithmic_synthesis" });
      }

      const prompt = `You are FutureMe's Quantum Life Oracle and Futuristic Biographer.
Synthesize the user's past, passions, creations, travels, and aspirations into an extraordinary, poetic, deeply inspiring, and realistic futuristic vision profile.

User Data:
- Name: "${name || 'Adventurer'}"
- Dream Career: "${dreamCareer || 'Pioneer'}"
- Biggest Goal: "${biggestGoal || 'Make a lasting positive mark on the world'}"
- Hobbies & Passions: ${JSON.stringify(hobbies || [])}
- Places Travelled & Horizons Explored: ${JSON.stringify(placesTravelled || [])}
- Projects & Things Created: ${JSON.stringify(projects || [])}
- Proud Achievements & Milestones: ${JSON.stringify(achievements || [])}

Generate a rich future profile adhering to this JSON schema:
- archetype: { title: string, description: string, dominantTrait: string, rarityScore: string, element: string }
- personalizedQuote: string (A powerful, cinematic 2-sentence quote specifically addressing them and their journey)
- futureManifesto: string (A 2-3 paragraph stirring futuristic manifesto celebrating how their past journey forged who they are, and projecting them 5-8 years ahead into their ultimate best self as a ${dreamCareer})
- futureCareerTitle: string (An elevated futuristic professional title, e.g. "Distinguished AI Systems Architect & Global Creative Lead")
- futureSummary: string (A concise 1-2 sentence high-voltage summary of their future impact)
- timeline: Array of 6 chronological stages representing their journey:
  [
    { stage: "TODAY", label: string, subtitle: string, description: string, status: "completed", timeframe: "2026", iconType: "today", milestoneDetail: string },
    { stage: "LEARNING", label: string, subtitle: string, description: string, status: "active", timeframe: "2027", iconType: "learning", milestoneDetail: string },
    { stage: "BUILDING", label: string, subtitle: string, description: string, status: "upcoming", timeframe: "2028-2029", iconType: "building", milestoneDetail: string },
    { stage: "GROWING", label: string, subtitle: string, description: string, status: "upcoming", timeframe: "2030-2031", iconType: "growing", milestoneDetail: string },
    { stage: "ACHIEVING", label: string, subtitle: string, description: string, status: "upcoming", timeframe: "2032", iconType: "achieving", milestoneDetail: string },
    { stage: "MY FUTURE SELF", label: string, subtitle: string, description: string, status: "upcoming", timeframe: "2033+", iconType: "future", milestoneDetail: string }
  ]
- superpower: string (A unique synthesized strength derived from their combination of hobbies and achievements)
- cosmicCoordinates: { chronosYear: string, destinyIndex: number (85-99), innovationScore: number (88-99), impactSector: string }

Return strictly valid JSON.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are the master voice of FutureMe, a cinematic future self synthesizer. Inspire, elevate, and craft vivid, personalized journeys without clichés. Never return markdown formatting wrappers like ```json, only raw parseable JSON.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              archetype: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  dominantTrait: { type: Type.STRING },
                  rarityScore: { type: Type.STRING },
                  element: { type: Type.STRING },
                },
                required: ["title", "description", "dominantTrait", "rarityScore", "element"],
              },
              personalizedQuote: { type: Type.STRING },
              futureManifesto: { type: Type.STRING },
              futureCareerTitle: { type: Type.STRING },
              futureSummary: { type: Type.STRING },
              timeline: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    stage: { type: Type.STRING },
                    label: { type: Type.STRING },
                    subtitle: { type: Type.STRING },
                    description: { type: Type.STRING },
                    status: { type: Type.STRING },
                    timeframe: { type: Type.STRING },
                    iconType: { type: Type.STRING },
                    milestoneDetail: { type: Type.STRING },
                  },
                  required: ["stage", "label", "subtitle", "description", "status", "timeframe", "iconType"],
                },
              },
              superpower: { type: Type.STRING },
              cosmicCoordinates: {
                type: Type.OBJECT,
                properties: {
                  chronosYear: { type: Type.STRING },
                  destinyIndex: { type: Type.NUMBER },
                  innovationScore: { type: Type.NUMBER },
                  impactSector: { type: Type.STRING },
                },
                required: ["chronosYear", "destinyIndex", "innovationScore", "impactSector"],
              },
            },
            required: ["archetype", "personalizedQuote", "futureManifesto", "futureCareerTitle", "futureSummary", "timeline", "superpower", "cosmicCoordinates"],
          },
        },
      });

      const rawText = response.text || "{}";
      const cleanJson = rawText.replace(/```json/g, "").replace(/```/g, "").trim();
      const parsedData = JSON.parse(cleanJson);

      return res.json({
        success: true,
        data: { ...parsedData, aiGenerated: true },
        source: "gemini-3.7-flash",
      });
    } catch (error: any) {
      console.error("Gemini API generation error:", error);
      // Fallback seamlessly so the experience is never interrupted
      const fallback = generateSmartFallback(req.body);
      return res.json({
        success: true,
        data: fallback,
        source: "algorithmic_synthesis_fallback",
        note: error?.message || "AI fallback invoked",
      });
    }
  });

  // Vite middleware setup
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
    console.log(`FutureMe server listening on port ${PORT}`);
  });
}

startServer();
