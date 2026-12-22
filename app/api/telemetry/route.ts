import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Telemetry from "@/models/Telemetry";

export const runtime = "nodejs";

export async function GET() {
  try {
    await connectDB();

    const data = await Telemetry.findOne({
      deviceId: "ESP32_001"
    }).sort({ createdAt: -1 }).lean();

    return NextResponse.json({
      success: true,
      data
    });

  } catch {
    return NextResponse.json(
      { success: false },
      { status: 500 }
    );
  }
}
