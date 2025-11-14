import { NextRequest } from "next/server";
import { z } from "zod";

const MessageSchema = z.object({ role: z.string(), content: z.string() });
const BodySchema = z.object({ messages: z.array(MessageSchema).min(1) });

export async function POST(req: NextRequest) {
  try {
    const json = await req.json();
    const parsed = BodySchema.safeParse(json);
    if (!parsed.success) {
      const body = {
        error: {
          code: "BAD_REQUEST",
          message: "Invalid payload",
          details: parsed.error.format(),
          timestamp: new Date().toISOString(),
          requestId: crypto.randomUUID()
        }
      };
      return new Response(JSON.stringify(body), {
        status: 400,
        headers: { "content-type": "application/json" }
      });
    }

    const encoder = new TextEncoder();
    const stream = new ReadableStream<Uint8Array>({
      start(controller) {
        const send = (data: string) => controller.enqueue(encoder.encode(`data: ${data}\n\n`));
        send("Welcome to onboarding");
        send("Tell me about your startup");
        controller.close();
      }
    });

    return new Response(stream, {
      headers: {
        "content-type": "text/event-stream",
        "cache-control": "no-cache",
        "connection": "keep-alive"
      }
    });
  } catch (e) {
    const body = {
      error: {
        code: "INTERNAL_ERROR",
        message: "Unexpected error",
        timestamp: new Date().toISOString(),
        requestId: crypto.randomUUID()
      }
    };
    return new Response(JSON.stringify(body), {
      status: 500,
      headers: { "content-type": "application/json" }
    });
  }
}