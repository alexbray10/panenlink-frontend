export interface FarmerParsedInput {
  commodity: string;
  volume_kg: number;
  location_name: string;
  coordinates: [number, number]; // [lat, lng]
  readiness_date: string;
  spoilage_window_hours: number;
  market_destination: string;
  estimated_price_per_kg: number;
}

export interface TruckBackhaul {
  truck_id: string;
  driver_name: string;
  capacity_kg: number;
  origin: string;
  destination: string;
  route_path: [number, number][]; // Line coordinates
}

export interface MatchingResponse {
  parsed_farmer: FarmerParsedInput;
  matched_truck: TruckBackhaul;
  optimized_route: [number, number][]; // Waypoints: Truck start -> Farmer Pickups -> Market Destination
  metrics: {
    cost_regular_idr: number;
    cost_panenlink_idr: number;
    savings_percentage: number;
    carbon_reduced_kg: number;
    hours_saved_before_spoilage: number;
  };
}