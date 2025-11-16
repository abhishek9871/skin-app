import { GoogleGenAI, Type } from "@google/genai";
import type { GenerateContentResponse } from "@google/genai";
import type { AnalysisResult, Myth } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    disclaimer: {
      type: Type.STRING,
      description: "A mandatory disclaimer stating this is not medical advice and to consult a dermatologist."
    },
    potentialIssues: {
      type: Type.ARRAY,
      description: "A list of potential skin issues based on the user's input.",
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "The name of the potential skin condition." },
          description: { type: Type.STRING, description: "A simple explanation of the condition." },
          confidence: { type: Type.STRING, description: "A confidence level (e.g., High, Medium, Low)." }
        },
        required: ["name", "description", "confidence"]
      }
    },
    causalFactors: {
      type: Type.ARRAY,
      description: "A list of common factors that could be causing the skin issues.",
      items: { type: Type.STRING }
    },
    recommendedActions: {
      type: Type.ARRAY,
      description: "A list of actionable steps the user can take to improve their skin.",
      items: { type: Type.STRING }
    },
    recommendedRoutine: {
      type: Type.OBJECT,
      description: "A simple morning (AM) and evening (PM) skincare routine.",
      properties: {
        am: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Morning routine steps." },
        pm: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Evening routine steps." }
      },
      required: ["am", "pm"]
    }
  },
  required: ["disclaimer", "potentialIssues", "causalFactors", "recommendedActions", "recommendedRoutine"]
};

const mythSchema = {
  type: Type.OBJECT,
  properties: {
    myth: {
      type: Type.STRING,
      description: "A common skincare myth."
    },
    debunked: {
      type: Type.STRING,
      description: "A scientific and easy-to-understand explanation debunking the myth."
    }
  },
  required: ["myth", "debunked"]
};


export const analyzeSkin = async (description: string, image?: { mimeType: string, data: string }): Promise<AnalysisResult> => {
  const systemInstruction = `You are a helpful and reassuring AI skincare assistant for teenagers. Your goal is to provide general, educational information about common skin concerns. You are not a medical professional. Analyze the user's description and/or image to identify potential skin issues. Explain them in simple terms, suggest potential contributing factors, and recommend general best practices. Keep the tone supportive, empathetic, and positive. Output the data in the specified JSON schema.`;

  const parts = [];
  if (description) {
    parts.push({ text: `User's description of their skin concern: ${description}` });
  }
  if (image) {
    parts.push({ inlineData: image });
  }

  if (parts.length === 0) {
    throw new Error("Please provide a description or an image.");
  }
  
  const response: GenerateContentResponse = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: { parts },
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: analysisSchema,
    }
  });

  const text = response.text.trim();
  return JSON.parse(text);
};


export const checkIngredient = async (ingredient: string): Promise<string> => {
    const prompt = `Explain the skincare ingredient "${ingredient}" for a teenager. What does it do? What skin types is it good for? Are there any potential side effects or ingredients to avoid using it with? Keep the explanation simple, clear, and easy to understand. FORMAT THE RESPONSE AS HTML. Use tags like <h2> for headings, <p> for paragraphs, <ul> and <li> for lists, and <strong> for emphasis. Do not include <html> or <body> tags.`;
    
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });

    return response.text;
};

export const getMyth = async (): Promise<Myth> => {
    const prompt = `Tell me a common skincare myth and then debunk it with a simple, scientific explanation suitable for a teenager. Ensure the myth and debunked explanation are distinct.`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: mythSchema,
        }
    });

    const text = response.text.trim();
    return JSON.parse(text);
};