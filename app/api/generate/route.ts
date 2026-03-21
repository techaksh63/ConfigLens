import { NextResponse } from 'next/server';
import { callHuggingFace } from '@/lib/hf';
import { GENERATE_PROMPT } from '@/lib/prompt';

export async function POST(req: Request) {
  try {
    const { description } = await req.json();

    if (!description) {
      return NextResponse.json({ error: 'Description is required' }, { status: 400 });
    }

    const prompt = GENERATE_PROMPT(description);
    const response = await callHuggingFace(prompt, 1500, 0.5);
    
    const jsonResponse = await response.json();
    let text = jsonResponse[0]?.generated_text || "";

    if (!text) {
        throw new Error("No generated YAML found");
    }

    // Clean up markdown code blocks if any (Mistral/Llama sometimes add them)
    text = text.replace(/```yaml/g, '').replace(/```/g, '').trim();

    return NextResponse.json({ yaml: text });

  } catch (error: any) {
    console.error("Generate API error:", error);
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
  }
}
