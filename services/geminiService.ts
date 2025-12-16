import { GoogleGenAI } from "@google/genai";
import { Bus } from '../types';

// Initialize the client. API Key is assumed to be in process.env.API_KEY per guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const askBusAssistant = async (question: string, currentBusData: Bus | undefined): Promise<string> => {
  if (!process.env.API_KEY) {
    return "AI Service is unavailable (Missing API Key).";
  }

  const model = "gemini-2.5-flash";

  let context = "No bus data available.";
  
  if (currentBusData) {
    const lastUpdate = currentBusData.lastLocation 
      ? new Date(currentBusData.lastLocation.timestamp).toLocaleTimeString() 
      : "Never";

    const schedule = currentBusData.stops
      .map(s => `- ${s.name}: ${s.arrivalTime}`)
      .join('\n');
      
    context = `
      Bus Name: ${currentBusData.name}
      Route: ${currentBusData.route}
      Status: ${currentBusData.status}
      Driver Name: ${currentBusData.driver.name}
      Driver Phone: ${currentBusData.driver.phone}
      Driver Experience: ${currentBusData.driver.experience}
      Last Known Location: ${currentBusData.lastLocation ? `${currentBusData.lastLocation.latitude}, ${currentBusData.lastLocation.longitude}` : "Unknown"}
      Last Update Time: ${lastUpdate}
      
      Scheduled Stops:
      ${schedule}
    `;
  }

  const prompt = `
    You are a helpful assistant for the "CampusConnect" college bus tracker app.
    
    Current Bus Context:
    ${context}

    User Question: "${question}"

    Instructions:
    1. Answer based strictly on the provided context.
    2. If asked about arrival times, use the "Scheduled Stops" list.
    3. If the location is known, mention the time it was last updated.
    4. If asked about the driver, provide their name and phone number.
    5. Keep the answer short, friendly, and helpful for a student waiting for the bus.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });
    return response.text || "I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I'm having trouble connecting to the AI network right now.";
  }
};
