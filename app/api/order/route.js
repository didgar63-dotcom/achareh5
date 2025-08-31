export async function POST(request) {
  const data = await request.json();
  // In a real app, you'd validate and write to a DB.
  // For this MVP, we simply echo back.
  return new Response(JSON.stringify({ ok: true, received: data }), {
    headers: { "Content-Type": "application/json" }
  });
}
