import { NextResponse } from "next/server";
import { EXPERTS, SESSION_TYPES, TIME_SLOTS } from "@/data/experts";

export async function GET() {
  return NextResponse.json({
    experts: EXPERTS,
    sessionTypes: SESSION_TYPES,
    timeSlots: TIME_SLOTS,
  });
}
