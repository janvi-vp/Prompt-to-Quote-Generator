import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {

    const { style, description } = await request.json();

    if (!description || !description.trim()) {
      return NextResponse.json(
        { error: 'Description is required' },
        { status: 400 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'OpenAI API key is not configured' },
        { status: 500 }
      );
    }

    const styleInstructions: Record<string, string> = {
      Casual: 'Create a casual, relaxed quote that feels conversational and laid-back.',
      Funny: 'Create a humorous, witty quote that makes people smile. Add some playful language.',
      Confident: 'Create a powerful, assertive quote that exudes confidence and determination.',
      Cheerful: 'Create an upbeat, positive quote full of optimism and encouragement.',
      Friendly: 'Create a warm, supportive quote that feels like advice from a good friend.',
    };

    const systemPrompt = `You are a creative quote generator. ${styleInstructions[style] || styleInstructions.Confident}
The quote MUST be exactly 10 words or fewer. Keep it short, punchy, and impactful.
Include 1-2 relevant emojis that match the tone and message of the quote.
Do not use quotation marks in your response - just return the quote text directly.
Count the words carefully and ensure you do not exceed 10 words.`;

    const userPrompt = `Generate a quote about: ${description}`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.8,
      max_tokens: 50,
    });

    const quote = completion.choices[0]?.message?.content?.trim();

    if (!quote) {
      return NextResponse.json(
        { error: 'Failed to generate quote' },
        { status: 500 }
      );
    }

    return NextResponse.json({ quote });
  } catch (error) {
    console.error('Error generating quote:', error);
    
    if (error instanceof Error) {
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }
    
    return NextResponse.json(
      { error: 'An unexpected error occurred' },
      { status: 500 }
    );
  }
}
