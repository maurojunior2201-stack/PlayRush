import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getGameRecommendation(userPreferences: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a professional gamer assistant. Based on these preferences: "${userPreferences}", recommend 3 games. 
      Return the response in JSON format with this structure: 
      { "recommendations": [{ "title": string, "reason": string, "matchPercentage": number }] }`,
      config: {
        responseMimeType: "application/json",
      }
    });
    
    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Gemini Error:", error);
    return { recommendations: [] };
  }
}

export async function summarizeReview(reviewText: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Summarize this game review into 3 bullet points: "${reviewText}"`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Could not summarize review.";
  }
}
