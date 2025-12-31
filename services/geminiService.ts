import { GoogleGenAI } from "@google/genai";
import { Product } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const MODEL_NAME = 'gemini-3-flash-preview';

export const generateProductMarketingCopy = async (product: Product): Promise<string> => {
  try {
    const prompt = `
      Write a hypebeast-style, minimalist, and cool product description for:
      Product: ${product.name}
      Details: ${product.description}
      Tags: ${product.tags.join(', ')}

      Keep it under 50 words. Focus on material, vibe, and fit. No markdown.
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });
    
    return response.text || product.description;
  } catch (error) {
    console.error("Gemini Error:", error);
    return product.description;
  }
};

export const getStylistAdvice = async (history: {role: string, text: string}[], products: Product[]): Promise<string> => {
  try {
    const productContext = products.map(p => `${p.name} ($${p.price}) - ${p.category}`).join('\n');
    
    const systemInstruction = `
      You are 'MODA AI', a high-end streetwear stylist.
      Your vibe is cool, minimal, and direct. You know about techwear, gorpcore, and modern fashion trends.
      
      Inventory available:
      ${productContext}

      Suggest specific items from the inventory if they fit the user's request.
      Keep responses short, punchy, and lowercased where stylistically appropriate.
      Do not use markdown formatting like bold or lists.
    `;

    const contents = history.map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
    }));

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: contents,
      config: {
        systemInstruction: systemInstruction
      }
    });

    return response.text || "system offline. try again later.";
  } catch (error) {
    console.error("Gemini Stylist Error:", error);
    return "connection unstable.";
  }
};