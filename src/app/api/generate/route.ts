import Groq from "groq-sdk";
import { NextRequest } from "next/server";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const dryDescriptions: Record<string, string> = {
  low: "slightly dry, they might just be distracted",
  mild: "noticeably dry, the convo needs a spark",
  high: "extremely dry, rescue mode on",
  critical: "conversation flatlined, emergency revival needed",
};

export async function POST(req: NextRequest) {
  try {
    const { message, dryness, dryName, platform, type, tone } = await req.json();

    if (!message || !dryness || !platform || !type || !tone) {
      return Response.json({ error: "Missing fields" }, { status: 400 });
    }

    const prompt = `You are WINGPLAY, a witty digital wingman that helps people keep conversations alive.

The user received this dry/conversation-ending message on ${platform} from their ${type}:
"${message}"

Dryness level: ${dryName} (${dryDescriptions[dryness]})
Desired reply tone: ${tone}

Generate a SHORT, NATURAL reply (1-3 sentences max) that:
- Feels ${tone} and authentic
- Re-engages and sparks a response
- Does NOT sound desperate or try-hard
- Fits the ${platform} vibe
- Is clever but not cringe

Then explain in 1-2 short sentences WHY this reply works.

Respond ONLY in this exact JSON format, no markdown, no backticks, nothing else:
{"reply":"your suggested reply here","reason":"brief explanation of why it works"}`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 500,
      temperature: 0.8,
    });

    const raw = completion.choices[0]?.message?.content?.trim() || "";
    const clean = raw.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);

    return Response.json(parsed);
  } catch (err) {
    console.error("Groq error:", err);
    return Response.json({ error: "Failed to generate reply" }, { status: 500 });
  }
}