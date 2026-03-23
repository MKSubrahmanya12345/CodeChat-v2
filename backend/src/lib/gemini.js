import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

// Extract all GEMINI_API_KEY_X from process.env
const keys = Object.keys(process.env)
  .filter((key) => key.startsWith("GEMINI_API_KEY_"))
  .sort((a, b) => {
    const numA = parseInt(a.replace("GEMINI_API_KEY_", ""));
    const numB = parseInt(b.replace("GEMINI_API_KEY_", ""));
    return numA - numB;
  })
  .map((key) => process.env[key]);

if (keys.length === 0 && process.env.GEMINI_API_KEY) {
  keys.push(process.env.GEMINI_API_KEY);
}

let currentKeyIndex = 0;

export const getGeminiModel = () => {
  if (keys.length === 0) {
    throw new Error("No Gemini API keys found in .env");
  }

  const apiKey = keys[currentKeyIndex];
  console.log(`🤖 Using Gemini Key Index: ${currentKeyIndex + 1}`);
  
  const genAI = new GoogleGenerativeAI(apiKey);
  return genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
};

export const rotateGeminiKey = () => {
  if (keys.length > 1) {
    currentKeyIndex = (currentKeyIndex + 1) % keys.length;
    console.log(`🔄 Rotated to Gemini Key Index: ${currentKeyIndex + 1}`);
    return true;
  }
  return false;
};

/**
 * Execute a prompt with automatic key rotation on failure.
 * @param {string} prompt 
 * @param {boolean} isJson If true, forces JSON output.
 */
export const executeDeterministicPrompt = async (prompt, isJson = false) => {
  let attempts = 0;
  const maxAttempts = keys.length || 1;

  while (attempts < maxAttempts) {
    try {
      const model = getGeminiModel();
      const result = await model.generateContent(prompt);
      const response = await result.response;
      let text = response.text();

      if (isJson) {
        // Clean markdown code blocks
        text = text.replace(/```json/g, "").replace(/```/g, "").trim();
        return JSON.parse(text);
      }
      return text;
    } catch (error) {
      console.error(`❌ Gemini API Error with Key ${currentKeyIndex + 1}:`, error.message);
      
      const wasRotated = rotateGeminiKey();
      if (!wasRotated) {
        throw error; // No more keys to rotate
      }
      attempts++;
    }
  }
  
  throw new Error("Failed to execute prompt after exhausting all API keys.");
};
