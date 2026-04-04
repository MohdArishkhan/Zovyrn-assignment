import { NextResponse } from "next/server";
import OpenAI from "openai";
import { checkRateLimit } from "@/lib/rateLimit";

export const runtime = "nodejs";

const WINDOW_MS = 60 * 1000;
const LIMIT = 10;

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || process.env.NEXT_PUBLIC_OPENAI_API_KEY,
});

function getClientIp(request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`financial-advice:${ip}`, {
    limit: LIMIT,
    windowMs: WINDOW_MS,
  });

  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: "Too many requests. Please try again later.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rate.retryAfter),
          "X-RateLimit-Limit": String(LIMIT),
          "X-RateLimit-Remaining": "0",
          "X-RateLimit-Reset": String(Math.ceil(rate.resetAt / 1000)),
        },
      }
    );
  }

  if (!openai.apiKey) {
    return NextResponse.json(
      { error: "OPENAI_API_KEY is not configured on the server." },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();
    const totalBudget = Number(body?.totalBudget ?? 0);
    const totalIncome = Number(body?.totalIncome ?? 0);
    const totalSpend = Number(body?.totalSpend ?? 0);

    if ([totalBudget, totalIncome, totalSpend].some(Number.isNaN)) {
      return NextResponse.json(
        { error: "Invalid payload. totalBudget, totalIncome, totalSpend must be numbers." },
        { status: 400 }
      );
    }

    const userPrompt = `
Based on the following financial data:
- Total Budget: ${totalBudget} USD
- Expenses: ${totalSpend} USD
- Incomes: ${totalIncome} USD
Provide detailed financial advice in 2 sentences to help the user manage their finances more effectively.
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: userPrompt }],
      temperature: 0.7,
    });

    const advice = completion.choices?.[0]?.message?.content?.trim();

    return NextResponse.json(
      {
        advice:
          advice ||
          "Sorry, I could not generate financial advice right now. Please try again.",
      },
      {
        status: 200,
        headers: {
          "X-RateLimit-Limit": String(LIMIT),
          "X-RateLimit-Remaining": String(rate.remaining),
          "X-RateLimit-Reset": String(Math.ceil(rate.resetAt / 1000)),
        },
      }
    );
  } catch (error) {
    console.error("Error generating financial advice:", error);
    return NextResponse.json(
      { error: "Failed to generate financial advice." },
      { status: 500 }
    );
  }
}
