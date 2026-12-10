import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const task = String(body?.task || "ideas");
    const prompt = String(body?.prompt || "").trim();

    if (!prompt) {
      return NextResponse.json(
        { error: "Please enter a prompt describing your design." },
        { status: 400 }
      );
    }

    const openaiKey = process.env.OPENAI_API_KEY;
    const geminiKey = process.env.GEMINI_API_KEY;

    if (!openaiKey && !geminiKey) {
      return NextResponse.json(
        {
          error:
            "AI service is not configured yet. Add OPENAI_API_KEY or GEMINI_API_KEY in your environment variables (.env.local / Vercel Project Settings) to enable live AI suggestions.",
          configured: false,
        },
        { status: 501 }
      );
    }

    const systemPrompt = `You are a professional graphic designer and church media assistant for Go-Edit. Task type: ${task}. Give concise, practical, ready-to-use output.`;

    if (openaiKey) {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: prompt },
          ],
          temperature: 0.7,
          max_tokens: 450,
        }),
      });
      if (!res.ok) {
        return NextResponse.json(
          { error: `OpenAI API error (${res.status}).` },
          { status: 502 }
        );
      }
      const data = await res.json();
      const output = data?.choices?.[0]?.message?.content || "";
      return NextResponse.json({ output, provider: "openai" });
    }

    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
        geminiKey!
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: `${systemPrompt}\n\nUser request: ${prompt}` }],
            },
          ],
        }),
      }
    );
    if (!geminiRes.ok) {
      return NextResponse.json(
        { error: `Gemini API error (${geminiRes.status}).` },
        { status: 502 }
      );
    }
    const geminiData = await geminiRes.json();
    const output =
      geminiData?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    return NextResponse.json({ output, provider: "gemini" });
  } catch {
    return NextResponse.json(
      { error: "Failed to process AI request." },
      { status: 500 }
    );
  }
}
