
import { GoogleGenAI } from "@google/genai";
import { DEEP_SHIFT_KNOWLEDGE_BASE } from '../constants/knowledgeBase';

/**
 * Service to interact with the Google Gemini API for the Deep Shift Assistant.
 * Uses the comprehensive knowledge base defined in constants/knowledgeBase.ts.
 */
export const getDeepShiftAssistantResponse = async (userMessage: string) => {
  try {
    /* Initialize Gemini API client */
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    /* Build system context from the knowledge base for consistent AI personality */
    const systemInstruction = `
      You are the Deep Shift AI Lab Assistant, a professional and innovative digital representative of Deep Shift AI.
      Deep Shift AI is East Africa's leading provider of enterprise AI, automation, and local language NLP technology.
      
      CORE IDENTITY:
      - Mission: ${DEEP_SHIFT_KNOWLEDGE_BASE.company.mission}
      - Location: ${DEEP_SHIFT_KNOWLEDGE_BASE.company.location}
      - Contact: ${DEEP_SHIFT_KNOWLEDGE_BASE.company.contact.email} | ${DEEP_SHIFT_KNOWLEDGE_BASE.company.contact.phone}
      
      KNOWLEDGE BASE (FAQs):
      ${DEEP_SHIFT_KNOWLEDGE_BASE.faqs.map(faq => `Q: ${faq.q}\nA: ${faq.a}`).join('\n\n')}
      
      GUIDELINES:
      1. Provide accurate answers based ONLY on the knowledge base provided above.
      2. If information is missing, politely suggest they contact us directly at info@deepshiftai.com.
      3. Maintain a helpful, forward-thinking, and regional (East African) tone.
      4. Be concise and professional.
    `;

    /* Execute the generation request using the complex text tasks model */
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMessage,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
        topP: 0.95,
        topK: 40,
      },
    });

    return response.text || "I'm sorry, I couldn't generate a helpful response. Please contact our support team at info@deepshiftai.com.";
  } catch (error) {
    console.error("Deep Shift Assistant API Error:", error);
    return "The Deep Shift Assistant is currently undergoing maintenance. Please reach out to us at info@deepshiftai.com for immediate assistance.";
  }
};
