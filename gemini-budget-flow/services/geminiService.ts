import { GoogleGenAI, Type } from "@google/genai";
import { SmartEntryResponse } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = 'gemini-2.5-flash';

/**
 * Analyzes text and/or image input to extract transaction details.
 * returns a list of transactions found in the input.
 */
export const parseTransactionInput = async (
  textInput: string,
  imageBase64?: string
): Promise<SmartEntryResponse> => {
  try {
    const parts: any[] = [];

    // Add image if present
    if (imageBase64) {
      // Remove data URL prefix if present (e.g., "data:image/jpeg;base64,")
      const base64Data = imageBase64.split(',')[1] || imageBase64;
      parts.push({
        inlineData: {
          mimeType: 'image/jpeg', // Assuming jpeg for simplicity, but could be dynamic
          data: base64Data
        }
      });
    }

    // Add text prompt
    const prompt = `
      Analyze the provided input (text and/or image) and extract financial transaction details.
      If it is a receipt, extract the total amount, the merchant (as description), and infer a category.
      If it is natural language text, parse the intent.
      Return a JSON object containing an array of transactions.
      Each transaction must have:
      - amount: number
      - type: "income" or "expense"
      - category: One of [Food, Housing, Transport, Utilities, Shopping, Entertainment, Health, Salary, Investment, Gift, Other]
      - description: Short text description
      - date: ISO 8601 date string (use today's date if not specified)
      
      User input: "${textInput}"
    `;
    
    parts.push({ text: prompt });

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: { parts },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            transactions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  amount: { type: Type.NUMBER },
                  type: { type: Type.STRING, enum: ["income", "expense"] },
                  category: { type: Type.STRING },
                  description: { type: Type.STRING },
                  date: { type: Type.STRING },
                },
                required: ["amount", "type", "category", "description", "date"]
              }
            }
          }
        }
      }
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error("No response from Gemini");
    }

    return JSON.parse(responseText) as SmartEntryResponse;

  } catch (error) {
    console.error("Gemini Analysis Failed:", error);
    throw error;
  }
};
