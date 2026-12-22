const TEST_EVENTS = ["relay.test", "order.paid"];
const MAX_BYTES = 20_000;
const headers = { "cache-control": "no-store", "x-content-type-options": "nosniff" };

function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers });
}

export function GET() {
  return json({
    status: "ready",
    method: "POST",
    eventType: "relay.test",
    eventTypes: TEST_EVENTS,
    usage: "Send relay.test or the default order.paid sample from Relay.",
  });
}

export async function POST(request: Request) {
  const webhookId = request.headers.get("webhook-id");
  if (!webhookId || !/^msg_[a-f0-9]{24}$/.test(webhookId)) {
    return json({ error: "A Relay webhook ID is required." }, 400);
  }
  const contentType = request.headers.get("content-type")?.split(";", 1)[0].trim().toLowerCase();
  if (contentType !== "application/json") {
    return json({ error: "Use Content-Type: application/json." }, 415);
  }
  if (Number(request.headers.get("content-length")) > MAX_BYTES) {
    return json({ error: "Request body is too large." }, 413);
  }
  if (!request.body) return json({ error: "A JSON event is required." }, 400);

  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let bytes = 0;
  let text = "";
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_BYTES) {
        await reader.cancel();
        return json({ error: "Request body is too large." }, 413);
      }
      text += decoder.decode(value, { stream: true });
    }
    text += decoder.decode();
  } finally {
    reader.releaseLock();
  }

  let event: unknown;
  try {
    event = JSON.parse(text);
  } catch {
    return json({ error: "Request body is not valid JSON." }, 400);
  }
  if (!event || typeof event !== "object" || !("type" in event) || typeof event.type !== "string"
    || !TEST_EVENTS.includes(event.type)
    || !("timestamp" in event) || typeof event.timestamp !== "string"
    || !Number.isFinite(Date.parse(event.timestamp)) || !("data" in event)) {
    return json({ error: "Send a relay.test or order.paid event with a timestamp and data." }, 422);
  }

  return json({ status: "received", webhookId, type: event.type });
}
