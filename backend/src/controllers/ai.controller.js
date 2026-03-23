import { executeDeterministicPrompt } from "../lib/gemini.js";
import { PHASE_1_PROMPT } from "../lib/prompts.js";
import Project from "../models/Project.model.js";

// ??$$$ Chat controller for Phase 1 Interrogation
export const chatWithInterviewer = async (req, res) => {
  const { projectId, message, history } = req.body;

  try {
    if (!message) {
      return res.status(400).json({ message: "Message is required" });
    }

    // 1. Build the full context prompt
    // Incorporate history for conversational memory
    const historyContext = history
      .map((h) => `${h.role === "user" ? "USER" : "AI"}: ${h.content}`)
      .join("\n");

    const fullPrompt = `${PHASE_1_PROMPT}\n\nCONVERSATION HISTORY:\n${historyContext}\n\nNEW USER MESSAGE: ${message}`;

    // 2. Execute with Gemini (Locked to Flash for speed/determinism)
    const aiResponse = await executeDeterministicPrompt(fullPrompt);

    // 3. Check if AI emitted the FINAL_MANIFEST
    const manifestIdx = aiResponse.indexOf("FINAL_MANIFEST:");
    let manifest = null;

    if (manifestIdx !== -1) {
      const manifestStr = aiResponse.substring(manifestIdx + "FINAL_MANIFEST:".length).trim();
      try {
        manifest = JSON.parse(manifestStr);
        
        // ??$$$ Success: Update the project with the locked idea
        if (projectId) {
            await Project.findByIdAndUpdate(projectId, {
                idea: manifest,
                currentPhase: 2, // Auto-advance to Models phase
            });
        }
      } catch (e) {
        console.log("Failed to parse manifest from AI response", e.message);
      }
    }

    res.status(200).json({
      reply: aiResponse,
      manifest: manifest, // If present, the frontend can use this to lock the phase
    });
  } catch (error) {
    console.log("Error in chatWithInterviewer controller", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
