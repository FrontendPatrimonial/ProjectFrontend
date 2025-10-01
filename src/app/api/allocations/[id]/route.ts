import { NextRequest, NextResponse } from "next/server";

type Params = { id: string };

// GET /api/allocations/[id]
export async function GET(
  _req: NextRequest,
  context: { params: Promise<Params> } // 👈 note o Promise aqui
) {
  const { id } = await context.params;   // 👈 await nos params
  const API = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:3001";

  const res = await fetch(`${API}/allocations/${id}`, { cache: "no-store" });
  if (!res.ok) {
    return NextResponse.json(
      { error: `Falha ao buscar allocation ${id}` },
      { status: res.status }
    );
  }
  const json = await res.json();
  return NextResponse.json(json, { status: 200 });
}

// PATCH /api/allocations/[id]
export async function PATCH(
  req: NextRequest,
  context: { params: Promise<Params> } // 👈 idem
) {
  const { id } = await context.params;
  const body = await req.json().catch(() => ({}));
  const API = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:3001";

  const res = await fetch(`${API}/allocations/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const json = await res.json().catch(() => ({}));
  return NextResponse.json(json, { status: res.status });
}
