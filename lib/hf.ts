// Switched from HuggingFace (unreliable free tier) to Groq.
// Groq is free, fast (~500 tok/s), and actually works.
// Get your free API key at: https://console.groq.com → API Keys
// Add to .env: GROQ_API_KEY=gsk_xxxxxxxxxxxx

export async function callHuggingFace(
  prompt: string,
  maxTokens: number = 1500,
  temperature: number = 0.3
) {
  const token = process.env.GROQ_API_KEY;
  if (!token) throw new Error("GROQ_API_KEY is not configured in your .env file. Get one free at https://console.groq.com");

  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "llama-3.1-8b-instant",   // free, fast, reliable
      messages: [{ role: "user", content: prompt }],
      max_tokens: maxTokens,
      temperature,
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(`Groq API failed (${res.status}): ${err.error?.message || JSON.stringify(err)}`);
  }

  const data = await res.json();
  const content = data.choices?.[0]?.message?.content;
  if (!content) throw new Error("Groq returned empty content.");

  // Same shape the rest of the app expects
  return {
    ok: true,
    json: async () => [{ generated_text: content }],
  } as any;
}