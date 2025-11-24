import { GoogleGenAI } from "@google/genai";

// Initialize the client using the API key from the environment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateAIResponse = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: "You are a helpful AI assistant integrated into a dashboard. Provide concise, helpful answers. If the user asks for a summary, be brief. Formatting in Markdown is supported.",
      }
    });
    
    return response.text || "Sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Error generating content:", error);
    return "An error occurred while contacting the AI service. Please check your API Key or connection.";
  }
};
