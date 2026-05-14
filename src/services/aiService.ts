import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export interface Candidate {
  id: string;
  name: string;
  email: string;
  role: string;
  experience: number;
  skills: string[];
  summary?: string;
  rank?: number;
}

export const analyzeResume = async (resumeText: string): Promise<Partial<Candidate>> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Extract candidate details from the following resume text: \n\n${resumeText}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            role: { type: Type.STRING },
            experience: { type: Type.NUMBER, description: "Years of experience" },
            skills: { type: Type.ARRAY, items: { type: Type.STRING } },
            summary: { type: Type.STRING, description: "One sentence professional summary" },
          },
          required: ["name", "role", "experience", "skills", "summary"],
        },
      },
    });

    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Error analyzing resume:", error);
    return {};
  }
};

export const getHRPolicysResponse = async (query: string, context: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Context: ${context}\n\nEmployee Query: ${query}\n\nAs an AI HR Agent, provide a professional, helpful, and compliant answer based ON THE CONTEXT provided. If the answer is not in the context, politely state that you'll need to check with a human HR representative.`,
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error getting HR response:", error);
    return "I'm sorry, I'm having trouble accessing our policy database right now.";
  }
};

export const rankCandidates = async (candidates: Candidate[], jobDescription: string): Promise<Candidate[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Job Description: ${jobDescription}\n\nCandidates: ${JSON.stringify(candidates)}\n\nRank these candidates based on fit. Return the updated candidates list with a 'rank' (1-10) and 'summary' of why they fit.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              rank: { type: Type.NUMBER },
              summary: { type: Type.STRING },
            },
            required: ["id", "rank", "summary"],
          },
        },
      },
    });

    const rankings = JSON.parse(response.text.trim());
    return candidates.map(c => {
      const r = rankings.find((rank: any) => rank.id === c.id);
      return { ...c, ...r };
    }).sort((a, b) => (b.rank || 0) - (a.rank || 0));
  } catch (error) {
    console.error("Error ranking candidates:", error);
    return candidates;
  }
};
