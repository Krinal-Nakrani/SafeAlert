import { Groq } from "groq-sdk";

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true // Necessary for client-side demo, though usually backend is preferred
});

export const analyzeSituation = async (context) => {
  try {
    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "You are an AI emergency response assistant. Analyze the situation context and provide: 1. Threat assessment (High/Medium/Low), 2. Suggested message for emergency contacts, 3. Recommended immediate action. Be concise and professional."
        },
        {
          role: "user",
          content: `Context: ${JSON.stringify(context)}`
        }
      ],
      model: "llama3-70b-8192",
      response_format: { type: "json_object" }
    });

    return JSON.parse(completion.choices[0].message.content);
  } catch (error) {
    console.error("Groq Analysis Error:", error);
    return {
      threat: "Unknown",
      message: "Emergency triggered. Please check on me.",
      action: "Stay in a well-lit area and wait for help."
    };
  }
};
