import { NextResponse } from "next/server";
import { getPlantById } from "@/data/plants";

export async function GET(_request, { params }) {
  const { id } = await params;
  const plant = getPlantById(id);

  if (!plant) {
    return NextResponse.json({ error: "Plant not found" }, { status: 404 });
  }

  return NextResponse.json({ plant });
}
