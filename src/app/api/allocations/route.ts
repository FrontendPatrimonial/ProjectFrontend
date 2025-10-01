// src/app/api/allocations/route.ts
import { NextResponse } from "next/server";
import { getAllocations } from "@/server/db/mock";

export const dynamic = "force-dynamic"; // sem cache

export async function GET() {
  return NextResponse.json(getAllocations());
}
