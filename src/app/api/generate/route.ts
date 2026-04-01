import { NextRequest, NextResponse } from "next/server";
export async function POST(req: NextRequest) {
  try {
    const { genre, scale, complexity, features } = await req.json();
    const prompt = `You are a simulation game designer. Design a simulation game:
- **Genre:** ${genre}
- **Scale:** ${scale}
- **Complexity:** ${complexity}
- **Key Features:** ${features}

Provide: 1) Game Concept, 2) Core Simulation Systems (with parameters), 3) Progression Loop, 4) Economy/Resource System, 5) UI/UX Design Priorities, 6) Modding Potential, 7) Technical Considerations.`;
    const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
      method: "POST",
      headers: { "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: "deepseek-chat", messages: [
        { role: "system", content: "You are a simulation game designer and systems architect." },
        { role: "user", content: prompt }
      ], temperature: 0.9, max_tokens: 2000 }),
    });
    if (!response.ok) return NextResponse.json({ error: await response.text() }, { status: response.status });
    const data = await response.json();
    return NextResponse.json({ result: data.choices?.[0]?.message?.content || "No response." });
  } catch (err: unknown) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Unknown error" }, { status: 500 });
  }
}
