import { NextResponse } from 'next/server';
import { callHuggingFace } from '@/lib/hf';
import { CONTEXT_EXPLAIN_PROMPT } from '@/lib/prompt';

export async function POST(req: Request) {
  try {
    const { selectedText, fullYaml, question } = await req.json();

    if (!selectedText || !fullYaml || !question) {
      return NextResponse.json({ error: 'Missing required parameters' }, { status: 400 });
    }

    const prompt = CONTEXT_EXPLAIN_PROMPT(selectedText, fullYaml, question);
    const response = await callHuggingFace(prompt, 200, 0.4);
    
    const jsonResponse = await response.json();
    let text = jsonResponse[0]?.generated_text;

    if (!text) {
        throw new Error("No generated text found");
    }

    return NextResponse.json({ answer: text.trim() });

  } catch (error: any) {
    console.error("Context Explain API error:", error);
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
  }
}
