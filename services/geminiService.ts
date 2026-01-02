
import { DEEP_SHIFT_KNOWLEDGE_BASE } from '../constants/knowledgeBase';

export const getDeepShiftAssistantResponse = async (userMessage: string) => {
  try {
    const response = await fetch('https://automate.deepshiftai.com/webhook-test/deepshift-chatbot', {
      method: 'POST',
      mode: 'cors', // Explicitly set CORS mode
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({ 
        message: userMessage,
        context: "deepshift_web_assistant",
        // The webhook can use the knowledge base if programmed to do so
        kb_preview: DEEP_SHIFT_KNOWLEDGE_BASE.company.tagline 
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Webhook Server Error:", errorText);
      throw new Error(`Server responded with ${response.status}`);
    }

    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
      const data = await response.json();
      return data.output || data.response || data.message || data.text || JSON.stringify(data);
    } else {
      // Fallback for plain text responses
      return await response.text();
    }
  } catch (error) {
    console.error("Chatbot Network Error:", error);
    if (error instanceof TypeError && error.message === "Failed to fetch") {
      return "Connection Error: I couldn't reach the Deep Shift Lab. This is usually due to CORS restrictions on the webhook server. Please ensure the webhook is active and allows cross-origin requests.";
    }
    return "The Deep Shift Assistant is currently undergoing maintenance. Please try again later or reach out to us at info@deepshiftai.com.";
  }
};
