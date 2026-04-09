import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateLogo() {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: 'Futuristic and minimalist logo for a gaming app called "PLAYRUSH". Cyberpunk style with neon purple and blue colors. Dark background. Modern typography with a subtle glitch effect. Include a symbol representing speed and promotions, like a lightning bolt or digital energy, integrated into the name. Clean, professional, premium tech startup look.',
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        },
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  } catch (error) {
    console.error("Error generating logo:", error);
  }
  return null;
}
