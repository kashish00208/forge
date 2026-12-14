import Groq from "groq-sdk";
import "dotenv/config";

const apiKey = process.env.GROQ_API_KEY;

if (!apiKey) {
  throw new Error(
    "GROQ_API_KEY is missing. Add it to your .env file.",
  );
}

const groq = new Groq({
  apiKey,
});

export async function generateResponse(
  prompt: string,
  systemPrompt = "You are FORGE, an autonomous AI coding agent. Help users with software development tasks.",
): Promise<string> {
  try {
    const completion = await groq.chat.completions.create({
      model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.2,
    });

    const response = completion.choices[0]?.message?.content;

    if (!response) {
      throw new Error("Groq returned an empty response.");
    }

    return response;
  } catch (error) {
    console.error("Groq API Error:", error);
    throw error;
  }
}
