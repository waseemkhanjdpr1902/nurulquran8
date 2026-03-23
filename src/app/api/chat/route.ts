import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  // If no API key, return a friendly message instead of crashing
  if (!apiKey || apiKey === "sk-ant-your-key-here") {
    return NextResponse.json({
      reply: "The AI assistant is not configured yet. To enable it, add your ANTHROPIC_API_KEY to the Vercel environment variables. In the meantime, you can explore all the Quran, Hadith, Duas, and Azkar sections!",
    });
  }

  try {
    const { message, history } = await req.json();
    if (!message?.trim()) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const messages = [
      ...((history || []) as any[]).slice(-8).map((m: any) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      })),
      { role: "user" as const, content: message },
    ];

    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1024,
        system: `You are NurulQuran's Islamic knowledge assistant. You help Muslims learn about the Quran, Hadith, Islamic history, and how to apply Islamic principles in daily life.

Be warm, knowledgeable, and respectful. When quoting the Quran, include the Surah name and verse number. When mentioning Prophet Muhammad, add ﷺ. Keep responses clear and helpful. Do not issue religious rulings (fatwas) — recommend consulting scholars for such matters.`,
        messages,
      }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err?.error?.message || "API request failed");
    }

    const data = await res.json();
    const reply = data.content?.[0]?.text || "I could not generate a response. Please try again.";
    return NextResponse.json({ reply });
  } catch (error: any) {
    console.error("Chat error:", error.message);
    return NextResponse.json(
      { error: error.message || "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
