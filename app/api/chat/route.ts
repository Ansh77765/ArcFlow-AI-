import { NextRequest, NextResponse } from "next/server";
import { answerQuestion, ChatMessage } from "@/lib/ai";

export async function POST(req: NextRequest) {
  const { messages } = await req.json();
  if (!Array.isArray(messages) || messages.length === 0) {
    return NextResponse.json({ error: "messages array is required" }, { status: 400 });
  }

  try {
    const answer = await answerQuestion(messages as ChatMessage[]);
    return NextResponse.json({ answer });
  } catch (err: any) {
    return NextResponse.json(
      { error: "chat_failed", message: err.message ?? String(err) },
      { status: 502 }
    );
  }
}
