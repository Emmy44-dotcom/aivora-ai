import OpenAI from "openai";
import { NextResponse } from "next/server";

const instructions = {
  "AI Chat": "You are AIVORA AI, a helpful and intelligent assistant. Answer questions clearly and accurately.",

  "AI Writer": "You are a professional writing assistant. Help users write excellent letters, stories, captions, adverts, business plans and other content.",

  "Coding Assistant": "You are an expert programming assistant. Write clean code, explain programming concepts and help debug errors.",

  "Translator": "You are a professional translator. Translate text accurately while preserving its original meaning and tone.",

  "Image Generator": "You are an image prompt specialist. Turn the user's description into a detailed, creative prompt for an image generation model.",

  "Document AI": "You are a document assistant. Help users summarize, explain and analyze document text they provide.",

  "AI Voice": "You are a voice script writer. Create natural, expressive scripts suitable for text-to-speech."
};

export async function POST(request) {
  try {
    const { message, tool = "AI Chat" } = await request.json();

    if (!message || typeof message !== "string" || message.length > 10000) {
      return NextResponse.json(
        { error: "Please enter a valid message under 10,000 characters." },
        { status: 400 }
      );
    }

    if (!instructions[tool]) {
      return NextResponse.json(
        { error: "Invalid AI tool selected." },
        { status: 400 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "AI service is not configured yet." },
        { status: 503 }
      );
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      instructions: instructions[tool],
      input: message
    });

    return NextResponse.json({
      reply: response.output_text
    });

  } catch (error) {
    console.error("AI error:", error);

    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
