import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function enrichMetadata(title: string, overview: string) {
  if (!process.env.GEMINI_API_KEY) return { summary: overview, tags: [] };

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Enrich the following movie/TV show metadata. Provide a catchy 1-sentence summary and 3 relevant tags.
      Title: ${title}
      Original Overview: ${overview}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            tags: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["summary", "tags"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini enrichment failed:", error);
    return { summary: overview, tags: [] };
  }
}
