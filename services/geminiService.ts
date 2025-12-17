
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function enhanceProfessionalBio(name: string, role: string, company: string): Promise<string> {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Write a short, professional one-sentence bio/tagline for an email signature for ${name} who is a ${role} at ${company}. Keep it under 15 words.`,
  });
  return response.text || "";
}
