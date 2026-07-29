import { NextResponse } from "next/server";
import type { MatchingResponse } from "../../../types/panenlink";

const fallbackMatchingData: MatchingResponse = {
  parsed_farmer: {
    commodity: "Cabai rawit merah",
    volume_kg: 12000,
    location_name: "Garut, Jawa Barat",
    coordinates: [-7.2279, 107.9087],
    readiness_date: "2026-07-29",
    spoilage_window_hours: 18,
    market_destination: "Pasar Induk Kramat Jati",
    estimated_price_per_kg: 22000,
  },
  matched_truck: {
    truck_id: "TRK-042",
    driver_name: "Budi Santoso",
    capacity_kg: 15000,
    origin: "Cimahi Depot",
    destination: "Kramat Jati Market",
    route_path: [
      [-6.8721, 107.5427],
      [-6.8891, 107.5961],
      [-6.915, 107.6352],
      [-7.0328, 107.7053],
      [-6.1954, 106.8206],
    ],
  },
  optimized_route: [
    [-6.8721, 107.5427],
    [-7.2279, 107.9087],
    [-6.1954, 106.8206],
  ],
  metrics: {
    cost_regular_idr: 8400000,
    cost_panenlink_idr: 5450000,
    savings_percentage: 35,
    carbon_reduced_kg: 1280,
    hours_saved_before_spoilage: 7.5,
  },
};

export async function POST(request: Request) {
  const payload = (await request.json().catch(() => null)) as
    | { message?: string }
    | null;

  if (payload?.message?.toLowerCase().includes("tomat")) {
    return NextResponse.json({
      ...fallbackMatchingData,
      parsed_farmer: {
        ...fallbackMatchingData.parsed_farmer,
        commodity: "Tomat greenhouse",
        volume_kg: 8400,
        location_name: "Bandung Barat, Jawa Barat",
        market_destination: "Pasar Induk Kramat Jati",
        estimated_price_per_kg: 18000,
      },
      matched_truck: {
        ...fallbackMatchingData.matched_truck,
        truck_id: "TRK-108",
        driver_name: "Slamet Widodo",
      },
    });
  }

  return NextResponse.json(fallbackMatchingData);
}