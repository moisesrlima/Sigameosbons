
import { GoogleGenAI } from "@google/genai";
import { GeoLocation } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const findNearbyPlaces = async (query: string, location: GeoLocation): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Onde tem ${query} por aqui? Me dê uma lista curta de locais reais próximos.`,
      config: {
        tools: [{ googleMaps: {} }],
        toolConfig: {
          retrievalConfig: {
            latLng: {
              latitude: location.lat,
              longitude: location.lng
            }
          }
        }
      },
    });
    
    return response.text || "Não encontrei nada, suspeitei desde o princípio!";
  } catch (error) {
    console.error("Gemini Maps Error:", error);
    return "Tentei usar meu martelo biônico para achar, mas falhei na conexão.";
  }
};
