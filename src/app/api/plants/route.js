import { NextResponse } from "next/server";
import { PLANTS } from "@/data/plants";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") || "").trim().toLowerCase();
  const category = searchParams.get("category") || "All";
  const light = searchParams.get("light") || "All";
  const care = searchParams.get("care") || "All";
  const petSafe = searchParams.get("petSafe") === "true";
  const maxPrice = searchParams.get("maxPrice");

  const filtered = PLANTS.filter((plant) => {
    if (
      q &&
      !plant.plantName.toLowerCase().includes(q) &&
      !plant.botanicalName.toLowerCase().includes(q) &&
      !plant.category.toLowerCase().includes(q)
    ) {
      return false;
    }
    if (category !== "All") {
      if (category === "Pet Friendly" && !plant.petSafe) return false;
      else if (category === "Air Purifier" && !plant.airPurifying && plant.category !== "Air Purifier")
        return false;
      else if (category !== "Pet Friendly" && category !== "Air Purifier" && plant.category !== category)
        return false;
    }
    if (light !== "All" && plant.light !== light) return false;
    if (care !== "All" && plant.careLevel !== care) return false;
    if (petSafe && !plant.petSafe) return false;
    if (maxPrice && Number.isFinite(Number(maxPrice)) && plant.price > Number(maxPrice)) {
      return false;
    }
    return true;
  });

  return NextResponse.json({ count: filtered.length, plants: filtered });
}
