import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK lazily to avoid throwing if API key is not yet set
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "",
      httpOptions: {
        headers: {
          'User-Agent': "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Status endpoint to inform frontend if live Gemini is enabled or running in realistic demo fallback mode
app.get("/api/status", (req, res) => {
  const hasApiKey = Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim() !== "");
  res.json({
    status: "ok",
    hasApiKey,
    model: "gemini-3.8-flash",
  });
});

// Endpoint: Generate Adventure Quest Plan
app.post("/api/generate-quest-plan", async (req, res): Promise<any> => {
  try {
    const {
      title,
      category,
      experienceLevel,
      desiredOutcome,
      targetDate,
      weeklyHours,
      dailyMinutes,
      challenges,
    } = req.body;

    if (!title || !category || !desiredOutcome) {
      return res.status(400).json({ error: "Missing required goal details." });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(200).json({
        isDemoFallback: true,
        message: "No GEMINI_API_KEY found in server environment. Client will use high-fidelity realistic fallback generator.",
      });
    }

    const ai = getGeminiClient();

    const prompt = `You are the master Gamification Architect for LifeQuest AI.
Design a compelling, realistic, and structured quest roadmap for the following user goal:
- Goal Title: "${title}"
- Category: ${category}
- Experience Level: ${experienceLevel || 'Beginner'}
- Desired Concrete Outcome: "${desiredOutcome}"
- Target Completion Date: ${targetDate || 'Flexible'}
- Dedicated Time: ${weeklyHours || 5} hours per week (around ${dailyMinutes || 30} minutes per daily mission)
- Known Constraints or Challenges: "${challenges || 'None reported'}"

Deconstruct this goal into 3 progressive, narrative-driven Milestones (Phase I: Foundation/Calibration, Phase II: Applied Practice & Skill Mastery, Phase III: Capstone Challenge & Goal Conquest).
Each milestone must contain 3 actionable, bite-sized daily missions (except the final milestone which can have 2-3 climax quests).
Each mission must have clear instructions, estimated minutes (respecting the daily target of ${dailyMinutes || 30} mins), difficulty (Easy, Medium, Hard, Epic), tangible completion criteria, and an XP reward (50 to 200 XP).
Provide a supportive summary explaining the strategic logic of this quest line.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: prompt,
      config: {
        systemInstruction:
          "You are an elite productivity scientist and game designer. Break goals into structured, achievable RPG-style quests. Always return strictly valid JSON according to the schema provided.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            aiSummary: {
              type: Type.STRING,
              description: "A motivating paragraph summarizing how this quest adventure leads to the desired outcome.",
            },
            estimatedTotalWeeks: {
              type: Type.INTEGER,
              description: "Estimated number of weeks to complete the journey.",
            },
            milestones: {
              type: Type.ARRAY,
              description: "List of sequential milestones.",
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING, description: "Milestone phase title." },
                  description: { type: Type.STRING, description: "Phase description and focus." },
                  targetWeek: { type: Type.INTEGER, description: "Week number." },
                  missions: {
                    type: Type.ARRAY,
                    description: "Quests within this milestone.",
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        title: { type: Type.STRING, description: "Mission name." },
                        description: { type: Type.STRING, description: "Brief mission overview." },
                        instructions: {
                          type: Type.ARRAY,
                          items: { type: Type.STRING },
                          description: "Step-by-step action items for the user.",
                        },
                        estimatedMinutes: { type: Type.INTEGER, description: "Estimated time in minutes." },
                        difficulty: {
                          type: Type.STRING,
                          description: "Easy, Medium, Hard, or Epic.",
                        },
                        completionCriteria: {
                          type: Type.STRING,
                          description: "How the user knows they have finished.",
                        },
                        xpReward: { type: Type.INTEGER, description: "XP rewarded upon completion (50-200)." },
                        resources: {
                          type: Type.ARRAY,
                          items: { type: Type.STRING },
                          description: "Useful tips, techniques, or search keywords.",
                        },
                      },
                      required: [
                        "title",
                        "description",
                        "instructions",
                        "estimatedMinutes",
                        "difficulty",
                        "completionCriteria",
                        "xpReward",
                      ],
                    },
                  },
                },
                required: ["title", "description", "targetWeek", "missions"],
              },
            },
          },
          required: ["aiSummary", "estimatedTotalWeeks", "milestones"],
        },
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    return res.json({
      isDemoFallback: false,
      data: parsed,
    });
  } catch (err: any) {
    console.error("Gemini Quest Plan Generation Error:", err);
    return res.status(200).json({
      isDemoFallback: true,
      error: err.message || "Failed to generate via Gemini API, falling back to realistic template.",
    });
  }
});

// Endpoint: AI Quest Coach Chat
app.post("/api/quest-coach", async (req, res): Promise<any> => {
  try {
    const { messages, context } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid messages payload." });
    }

    if (!process.env.GEMINI_API_KEY) {
      // Offline/Demo fallback response generator
      const lastMsg = messages[messages.length - 1]?.content?.toLowerCase() || "";
      let reply = "I'm in Demo Mode right now, but here is my strategic guidance: ";

      if (lastMsg.includes("next") || lastMsg.includes("mission") || lastMsg.includes("quest")) {
        reply += `Your current active quest is "${context?.currentMissionTitle || 'Baseline Assessment'}". Start by setting a 15-minute timer and removing all tab distractions. Remember: starting is 80% of the battle!`;
      } else if (lastMsg.includes("overwhelm") || lastMsg.includes("miss") || lastMsg.includes("tired")) {
        reply += "Never let a missed day become a missed week. In adventure games, when you take damage, you don't delete your character—you drink a potion and reset. Commit today to just 5 minutes of your minimum viable action to preserve your streak.";
      } else if (lastMsg.includes("break") || lastMsg.includes("hard") || lastMsg.includes("stuck")) {
        reply += "When a task feels daunting, split it into 3 microscopic steps: 1) Open the tools and write the first line, 2) Work for 10 minutes without judging quality, 3) Step back and log your first checkmark. Momentum creates motivation!";
      } else {
        reply += `You are currently Level ${context?.level || 1} (${context?.xp || 0} XP) on your quest for "${context?.goalTitle || 'your active goal'}". Consistency beats intensity every single time. What is one small step you can take in the next 10 minutes?`;
      }

      return res.json({
        response: reply,
        isDemoFallback: true,
        suggestedActions: [
          { label: "Give me a 10-minute micro-task", actionType: "micro_task" },
          { label: "How do I maintain my streak?", actionType: "streak_advice" },
          { label: "Help me review my milestones", actionType: "review_milestones" },
        ],
      });
    }

    const ai = getGeminiClient();

    const formattedContext = context
      ? `User Context:
- Active Goal: "${context.goalTitle || 'None'}"
- Category: ${context.category || 'General'}
- Current Level: ${context.level || 1} (${context.title || 'Novice'})
- Current XP: ${context.xp || 0}
- Current Streak: ${context.streak || 0} days
- Current Mission In Progress: "${context.currentMissionTitle || 'None active'}"
- Completed Missions: ${context.completedCount || 0}`
      : "No user context provided.";

    const systemInstruction = `You are the LifeQuest AI Guildmaster and Coach.
You assist users in staying consistent with their personal, academic, career, and fitness goals.
Embody a supportive, encouraging, and tactically sharp mentor (like a wise RPG guildmaster who also knows modern habit science, atomic habits, and flow states).
Keep advice concise, practical, highly actionable, and empathetic.
Never modify XP or database values yourself; provide actionable guidance that the user can do in the real world.
Format responses cleanly with paragraphs or bullet points. Avoid walls of text.

${formattedContext}`;

    const conversationHistory = messages.map((m: any) => `${m.role === 'user' ? 'Adventurer' : 'Guildmaster'}: ${m.content}`).join("\n\n");

    const prompt = `${conversationHistory}\n\nGuildmaster:`;

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const replyText = response.text || "Let's conquer your next objective one step at a time!";

    return res.json({
      response: replyText,
      isDemoFallback: false,
      suggestedActions: [
        { label: "Break this down further", actionType: "break_down" },
        { label: "What should I focus on next?", actionType: "next_focus" },
        { label: "I need a quick motivational boost", actionType: "motivation" },
      ],
    });
  } catch (err: any) {
    console.error("Gemini Coach Chat Error:", err);
    return res.status(200).json({
      response: "Keep moving forward! Even a 5-minute action maintains momentum and keeps your quest alive.",
      isDemoFallback: true,
      suggestedActions: [
        { label: "Give me a 10-minute micro-task", actionType: "micro_task" },
        { label: "Explain my next mission", actionType: "explain_next" },
      ],
    });
  }
});

// Configure Vite middleware in development or serve static build files in production
async function configureApp() {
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
    console.log(`LifeQuest AI server running on http://localhost:${PORT}`);
  });
}

configureApp().catch((err) => {
  console.error("Vite/Express integration startup breakdown:", err);
});
