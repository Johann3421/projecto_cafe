import { NextRequest } from "next/server"

// Ensure the global SSE clients set exists
if (!globalThis.__sseClients) {
  globalThis.__sseClients = new Set()
}

export const dynamic = "force-dynamic"

export async function GET(req: NextRequest) {
  const encoder = new TextEncoder()

  const stream = new ReadableStream({
    start(controller) {
      globalThis.__sseClients!.add(controller)

      // Send initial connection event
      controller.enqueue(encoder.encode(`event: connected\ndata: ${JSON.stringify({ connected: true })}\n\n`))

      // Heartbeat every 30s
      const heartbeat = setInterval(() => {
        try {
          controller.enqueue(encoder.encode(`:heartbeat\n\n`))
        } catch {
          clearInterval(heartbeat)
          globalThis.__sseClients!.delete(controller)
        }
      }, 30000)

      // Cleanup on close
      req.signal.addEventListener("abort", () => {
        clearInterval(heartbeat)
        globalThis.__sseClients!.delete(controller)
        try { controller.close() } catch {}
      })
    },
    cancel() {
      // Controller will be removed by abort handler
    },
  })

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    },
  })
}

declare global {
  var __sseClients: Set<ReadableStreamDefaultController> | undefined
}
