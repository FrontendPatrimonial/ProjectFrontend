// src/app/api/simulations/route.ts
import { NextResponse } from "next/server";
import { simulationsMock } from "@/server/db/mock";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(simulationsMock);
}
