import { NextResponse } from 'next/server';
import { callHuggingFace } from '@/lib/hf';
import { EXPLAIN_PROMPT } from '@/lib/prompt';

export async function POST(req: Request) {
  try {
    const { yamlContent } = await req.json();

    if (!yamlContent) {
      return NextResponse.json({ error: 'yamlContent is required' }, { status: 400 });
    }

    const prompt = EXPLAIN_PROMPT(yamlContent);
    const response = await callHuggingFace(prompt, 1800, 0.2);
    
    // Parse HF response
    const jsonResponse = await response.json();
    let text = jsonResponse[0]?.generated_text;

    if (!text) {
        throw new Error("No generated text found");
    }

    // Attempt to strip out any trailing/leading extra generation from Mistral model
    // which tends to wrap in markdown or prefix text. We only need the JSON.
    const startIdx = text.indexOf('{');
    const endIdx = text.lastIndexOf('}');
    
    if (startIdx !== -1 && endIdx !== -1 && endIdx >= startIdx) {
      text = text.substring(startIdx, endIdx + 1);
    }
    
    let result;
    try {
      result = JSON.parse(text);
    } catch (parseError) {
      console.error("Failed to parse AI response as JSON", text);
      return NextResponse.json({ error: "AI response was not valid JSON", raw: text }, { status: 500 });
    }

    return NextResponse.json(result);

  } catch (error: any) {
    console.error("Explain API error:", error);
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
  }
}
