import { GoogleGenAI } from "@google/genai";
import type { Decision } from '../types';

// This is a mock service. In a real application, you would import and use @google/genai.

interface ParsedDecision {
    type: 'food' | 'outfit' | 'task' | 'other';
    description: string;
    energyCost: 1 | 2 | 3;
}

export const parseDecisionsWithAI = async (text: string): Promise<ParsedDecision[]> => {
    console.log("Sending to mock Gemini service:", text);

    // Mocking an AI response based on keywords.
    // A real implementation would use Gemini with a responseSchema.
    /*
    import { GoogleGenAI, Type } from "@google/genai";

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
       model: "gemini-2.5-flash",
       contents: text,
       config: {
         systemInstruction: "Parse the following text and extract the decisions made. For each decision, provide a description, categorize it as 'food', 'outfit', 'task', or 'other', and estimate an energy cost from 1 (low) to 3 (high).",
         responseMimeType: "application/json",
         responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                type: {
                  type: Type.STRING,
                  description: "Category of the decision. Must be one of: 'food', 'outfit', 'task', 'other'."
                },
                description: {
                  type: Type.STRING,
                  description: "Description of the decision made."
                },
                energyCost: {
                  type: Type.INTEGER,
                  description: "Estimated energy cost from 1 (low) to 3 (high)."
                }
              },
              propertyOrdering: ["type", "description", "energyCost"],
            }
          },
       },
    });
    const resultText = response.text.trim();
    return JSON.parse(resultText);
    */

    // Simulate a delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const decisions: ParsedDecision[] = [];

    if (text.toLowerCase().includes('salad') || text.toLowerCase().includes('breakfast')) {
        decisions.push({ type: 'food', description: 'A healthy meal choice', energyCost: 1 });
    }
    if (text.toLowerCase().includes('shirt') || text.toLowerCase().includes('dress')) {
        decisions.push({ type: 'outfit', description: 'Picked out clothes', energyCost: 2 });
    }
    if (text.toLowerCase().includes('email') || text.toLowerCase().includes('report')) {
        decisions.push({ type: 'task', description: 'Completed a work task', energyCost: 3 });
    }
    if (decisions.length === 0) {
        decisions.push({ type: 'other', description: text, energyCost: 2 });
    }
    
    console.log("Mock Gemini response:", decisions);
    return decisions;
};


export const getVibeSuggestions = async (vibe: string): Promise<string> => {
    console.log("Sending to mock Gemini service for vibe check:", vibe);
    // Real implementation would be:
    /*
    import { GoogleGenAI } from "@google/genai";
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Based on this vibe: "${vibe}", give me a few fun, playful suggestions for activities, movies, or outfits. Make it sound encouraging and use emojis.`,
    });
    return response.text;
    */

    await new Promise(resolve => setTimeout(resolve, 1200));
    return `For a **${vibe}** vibe, how about this? 💖\n\n- **Activity:** Have a solo dance party in your room to your favorite playlist! 💃\n- **Movie:** Watch a feel-good comedy like 'Paddington 2'.\n- **Outfit:** Your comfiest, cutest PJs! 🎀\n\nGo on, you deserve it! ✨`;
};

export const generatePollIdea = async (): Promise<string> => {
    console.log("Asking Gemini for a poll idea.");
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: "Generate one fun, lighthearted poll question a young woman might ask her friends. The question should be a single sentence.",
    });
    return response.text;
};

export const generateAvatar = async (prompt: string): Promise<string> => {
    console.log("Asking Imagen to generate an avatar with prompt:", prompt);
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    // Add style guidance to the user's prompt
    const fullPrompt = `${prompt}, cute cartoon character, vector art, vibrant pastel colors, simple background`;

    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: fullPrompt,
        config: {
            numberOfImages: 1,
            outputMimeType: 'image/png',
            aspectRatio: '1:1',
        },
    });

    const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
    const imageUrl = `data:image/png;base64,${base64ImageBytes}`;
    return imageUrl;
};