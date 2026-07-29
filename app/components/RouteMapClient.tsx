"use client";

import { useMemo } from "react";
import { divIcon, type LatLngExpression } from "leaflet";
import { MapContainer, Marker, Popup, Polyline, TileLayer } from "react-leaflet";
import type { MatchingResponse } from "../types/panenlink";

export interface RouteMapProps {
  data?: MatchingResponse | null;
  className?: string;
}

const DEFAULT_CENTER: LatLngExpression = [-6.9, 107.6];
const DEFAULT_ZOOM = 9;

const DEFAULT_MARKET_CENTER: LatLngExpression = [-6.16, 106.85];

const truckIcon = divIcon({
  className: "",
  html: `
    <div class="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-lg shadow-slate-900/15">
      <span class="text-lg">🚚</span>
    </div>
  `,
  iconSize: [44, 44],
  iconAnchor: [22, 22],
  popupAnchor: [0, -18],
});

const farmerIcon = divIcon({
  className: "",
  html: `
    <div class="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50 text-emerald-700 shadow-lg shadow-emerald-600/15">
      <span class="text-lg">🌿</span>
    </div>
  `,
  iconSize: [44, 44],
  iconAnchor: [22, 22],
  popupAnchor: [0, -18],
});

const marketIcon = divIcon({
  className: "",
  html: `
    <div class="flex h-11 w-11 items-center justify-center rounded-2xl border border-amber-200 bg-amber-50 text-amber-700 shadow-lg shadow-amber-600/15">
      <span class="text-lg">🏬</span>
    </div>
  `,
  iconSize: [44, 44],
  iconAnchor: [22, 22],
  popupAnchor: [0, -18],
});

function formatNumber(value: number) {
  return new Intl.NumberFormat("id-ID").format(value);
}

function formatPercentage(value: number) {
  return new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 1,
  }).format(value);
}

export function RouteMapClient({ data, className = "" }: RouteMapProps) {
  const truckPoint = data?.matched_truck.route_path?.[0] ?? [-6.9147, 107.6098];
  const farmerPoint = data?.parsed_farmer.coordinates ?? [-7.09, 107.45];
  const marketPoint = (data?.optimized_route?.[data.optimized_route.length - 1] ?? DEFAULT_MARKET_CENTER) as LatLngExpression;

  const originalRoute = data?.matched_truck.route_path ?? [truckPoint, farmerPoint, marketPoint];
  const optimizedRoute = data?.optimized_route ?? [truckPoint, farmerPoint, marketPoint];

  const center = useMemo<LatLngExpression>(() => DEFAULT_CENTER, []);

  const farmerName = "Kelompok Tani " + (data?.parsed_farmer.location_name.split(",")[0] ?? "PanenLink");
  const commodity = data?.parsed_farmer.commodity ?? "Komoditas Hortikultura";
  const truckDriver = data?.matched_truck.driver_name ?? "Driver Backhaul";

  const remainingCapacity = Math.max(
    (data?.matched_truck.capacity_kg ?? 0) - (data?.parsed_farmer.volume_kg ?? 0),
    0,
  );

  const fuelSavings = data
    ? `${formatPercentage(data.metrics.savings_percentage)}% efisiensi biaya, estimasi BBM lebih hemat`
    : "Estimasi hemat BBM dari rute teroptimasi";

  return (
    <div className={`overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_18px_60px_-28px_rgba(15,23,42,0.35)] ${className}`}>
      <MapContainer
        center={center}
        zoom={DEFAULT_ZOOM}
        scrollWheelZoom
        className="h-[520px] w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Polyline
          positions={originalRoute}
          pathOptions={{
            color: "#94a3b8",
            weight: 3,
            dashArray: "8 10",
            opacity: 0.8,
          }}
        />

        <Polyline
          positions={optimizedRoute}
          pathOptions={{
            color: "#10b981",
            weight: 5,
            opacity: 0.95,
          }}
        />

        <Marker position={truckPoint as LatLngExpression} icon={truckIcon}>
          <Popup>
            <div className="space-y-1 text-sm">
              <p className="font-semibold text-slate-950">Truk Backhaul</p>
              <p>Driver: {truckDriver}</p>
              <p>
                Kapasitas sisa: {formatNumber(remainingCapacity)} kg
              </p>
              <p>{fuelSavings}</p>
            </div>
          </Popup>
        </Marker>

        <Marker position={farmerPoint as LatLngExpression} icon={farmerIcon}>
          <Popup>
            <div className="space-y-1 text-sm">
              <p className="font-semibold text-slate-950">Petani / Titik Panen</p>
              <p>Nama petani: {farmerName}</p>
              <p>Komoditas: {commodity}</p>
              <p>Volume agregat: {formatNumber(data?.parsed_farmer.volume_kg ?? 0)} kg</p>
            </div>
          </Popup>
        </Marker>

        <Marker position={marketPoint} icon={marketIcon}>
          <Popup>
            <div className="space-y-1 text-sm">
              <p className="font-semibold text-slate-950">Pasar Tujuan</p>
              <p>{data?.parsed_farmer.market_destination ?? "Pasar Induk Kramat Jati"}</p>
              <p>Node akhir rute optimasi OR-Tools</p>
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}