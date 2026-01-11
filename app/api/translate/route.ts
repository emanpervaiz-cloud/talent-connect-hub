import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });

  const { text, from, to } = body;
  if (!text || !from || !to) {
    return NextResponse.json({ error: 'Missing parameters' }, { status: 400 });
  }

  const key = process.env.OPENROUTER_API_KEY;
  if (!key) {
    return NextResponse.json({ error: 'Missing OPENROUTER_API_KEY environment variable' }, { status: 500 });
  }

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${key}`,
        "Content-Type": "application/json",
        "X-Title": "OneTiny Tool",
      },
      body: JSON.stringify({
        model: "openai/gpt-4o-mini",
        messages: [
          { role: "system", content: "You are a professional translation engine." },
          { role: "user", content: `Translate this text from ${from} to ${to}: "${text}"` },
        ],
      }),
    });

    if (!response.ok) {
      const textResp = await response.text();
      return NextResponse.json({ error: 'OpenRouter error', details: textResp }, { status: response.status });
    }

    const data = await response.json();
    const translated = data?.choices?.[0]?.message?.content ?? null;

    return NextResponse.json({ translated });
  } catch (err: any) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
