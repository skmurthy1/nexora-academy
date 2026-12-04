export async function POST(request: Request) {
  await request.text();
  return new Response(null, { status: 204 });
}

export async function GET() {
  return new Response(null, { status: 405, headers: { Allow: "POST" } });
}
