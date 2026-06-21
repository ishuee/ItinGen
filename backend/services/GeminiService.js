import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
import { prompt } from "../utils/promptBuilder.js";

dotenv.config();

const gemini_api_key = process.env.API_KEY;

if (!gemini_api_key) {
  throw new Error("Missing GEMINI API KEY in .env");
}

const googleAI = new GoogleGenerativeAI(gemini_api_key);

const geminiConfig = {
  temperature: 0.7,
  topP: 1,
  topK: 20,
  maxOutputTokens: 8192,
};

const geminiModel = googleAI.getGenerativeModel({
  model: "gemini-2.5-flash",  // or "gemini-2.5-flash-lite" for higher RPM
  generationConfig: geminiConfig,
});

const generateTripPlan = async ({
  fromLocation,
  destination,
  budget,
  currency,
  travelType,
  transport,
  days,
}) => {
  try {
    const resprompt = prompt({
      fromLocation,
      destination,
      budget,
      currency,
      travelType,
      transport,
      days,
    });

    const result = await geminiModel.generateContent(resprompt);
    const response = result.response;
    const text = await response.text();

    let parsed;

    try {
      parsed = JSON.parse(text);
    } catch (err) {
      console.error("Invalid JSON from Gemini:", text);

      // fallback instead of crashing
      return {
        success: false,
        raw: text,
        message: "Gemini returned invalid JSON",
      };
    }

    return parsed;

  }  catch (error) {
  console.log("Gemini error:", error);

  if (error.status === 429) {
    const quotaError = new Error("DAILY_LIMIT_REACHED");
    quotaError.status = 429;
    throw quotaError;
  }

  throw new Error("Failed to generate trip plan");
}

export { generateTripPlan };