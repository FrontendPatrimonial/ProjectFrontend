// src/app/api/history/route.ts
import { NextResponse } from "next/server";
import { historyMock } from "@/server/db/mock";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(historyMock);
}
