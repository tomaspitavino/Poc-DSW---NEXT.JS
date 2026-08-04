import { NextResponse } from "next/server";

export async function GET() {

  return NextResponse.json({
    time: new Date().toLocaleTimeString("es-AR"),
    generatedAt: new Date().toISOString(),
  });

}