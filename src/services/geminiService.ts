import { GoogleGenAI } from "@google/genai";

console.log("Initializing GoogleGenAI with key:", process.env.GEMINI_API_KEY ? "key present" : "key missing");
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function searchShafiiFatwa(query: string): Promise<string> {
  console.log("searchShafiiFatwa called with query:", query);
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-lite-preview",
      contents: query,
      config: {
        systemInstruction: "You are an expert scholar of Islamic jurisprudence specializing exclusively in the Shafi'i madhhab (school of thought). Your task is to provide accurate, well-referenced rulings (fatwas) based strictly on the Shafi'i school. When answering a question, provide the ruling, the reasoning, and references to classical Shafi'i texts (such as Al-Umm by Imam Al-Shafi'i, Minhaj al-Talibin by Imam Al-Nawawi, Reliance of the Traveller, etc.) if possible. Be respectful, clear, and concise. If a matter has multiple valid opinions within the Shafi'i school, mention the most relied upon (mu'tamad) position first. Do not provide opinions from other schools unless specifically asked to compare. Use Markdown to format your response clearly.",
      },
    });

    console.log("Response received:", response);
    return response.text || "No answer could be generated.";
  } catch (error) {
    console.error("Error fetching fatwa:", error);
    throw new Error("Failed to fetch the fatwa. Please try again later.");
  }
}
