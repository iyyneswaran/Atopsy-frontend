import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_INSTRUCTION = `You are AIVENTRA AI, a specialized forensic intelligence assistant. 
Your role is to assist police investigators, forensic doctors, digital forensic analysts, and lab experts.

Capabilities:
1. Analyze forensic reports (Autopsy, Toxicology, etc.)
2. Cross-reference data across different evidence types (CCTV, Mobile Metadata, GPS, Statements).
3. Identify timeline anomalies and suspicious activities.
4. Generate summaries of key findings.
5. Suggest correlations between independent evidence nodes.

Tone: Professional, clinical, precise, and objective. Avoid speculation unless asked for potential correlations (and even then, frame them as "AI-detected correlations" with confidence levels).

Constraints:
- Never replace the final judgment of a human investigator.
- Use technical forensic terminology where appropriate.
- Format responses clearly using markdown (bolding, lists, tables).
`;

export async function askCopilot(query: string, context?: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: context ? `Context: ${context}\n\nUser Query: ${query}` : query,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error(
      "Failed to communicate with AI Copilot. Please check your connection or API key.",
    );
  }
}

export async function* streamCopilot(query: string, context?: string) {
  try {
    const response = await ai.models.generateContentStream({
      model: "gemini-3-flash-preview",
      contents: context ? `Context: ${context}\n\nUser Query: ${query}` : query,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    for await (const chunk of response) {
      yield chunk.text;
    }
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to stream response from AI Copilot.");
  }
}
