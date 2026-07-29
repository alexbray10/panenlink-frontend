"use client";

import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import type { MatchingResponse } from "./types/panenlink";
import { Badge } from "./components/ui/badge";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card";

const defaultMessage =
	"Pak, saya punya 12 ton cabai rawit dari Garut siap kirim hari ini ke Pasar Induk Kramat Jati.";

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

const poolEntries = [
	{
		title: "Cabai rawit merah",
		location: "Garut",
		volume: "12 ton",
		urgency: "18 jam menuju spoilage window",
	},
	{
		title: "Tomat greenhouse",
		location: "Bandung Barat",
		volume: "8.4 ton",
		urgency: "Prioritas pengambilan hari ini",
	},
	{
		title: "Bawang merah",
		location: "Brebes",
		volume: "15 ton",
		urgency: "Perlu backhaul malam ini",
	},
];

function formatIdr(value: number) {
	return new Intl.NumberFormat("id-ID", {
		style: "currency",
		currency: "IDR",
		maximumFractionDigits: 0,
	}).format(value);
}

function formatNumber(value: number) {
	return new Intl.NumberFormat("id-ID").format(value);
}

function MetricCard({
	label,
	value,
	hint,
}: {
	label: string;
	value: string;
	hint: string;
}) {
	return (
		<div className="rounded-2xl border border-slate-200/70 bg-white/80 p-4 shadow-sm backdrop-blur">
			<p className="text-xs font-medium uppercase tracking-[0.28em] text-slate-500">
				{label}
			</p>
			<p className="mt-2 text-2xl font-semibold text-slate-950">{value}</p>
			<p className="mt-1 text-sm text-slate-500">{hint}</p>
		</div>
	);
}

function SectionShell({
	title,
	subtitle,
	children,
}: {
	title: string;
	subtitle: string;
	children: ReactNode;
}) {
	return (
		<Card className="p-5">
			<CardHeader>
				<CardTitle>{title}</CardTitle>
				<CardDescription>{subtitle}</CardDescription>
			</CardHeader>
			<CardContent>{children}</CardContent>
		</Card>
	);
}

export default function HomePage() {
	const [isProcessing, setIsProcessing] = useState(false);
	const [matchingData, setMatchingData] =
		useState<MatchingResponse | null>(fallbackMatchingData);
	const [chatMessage, setChatMessage] = useState(defaultMessage);
	const matchApiBaseUrl = process.env.NEXT_PUBLIC_MATCH_API_URL?.replace(/\/$/, "");
	const isMockMode = !matchApiBaseUrl;

	const routePolyline = useMemo(() => {
		const currentRoute = matchingData?.optimized_route ?? fallbackMatchingData.optimized_route;
		return currentRoute.map(([lat, lng], index) => ({
			lat,
			lng,
			index,
		}));
	}, [matchingData]);

	async function handleProcessPayload(message: string) {
		setIsProcessing(true);

		try {
			if (!matchApiBaseUrl) {
				setMatchingData(fallbackMatchingData);
				return;
			}

			const response = await fetch(`${matchApiBaseUrl}/api/v1/match`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ message }),
			});

			if (!response.ok) {
				throw new Error(`Backend responded with ${response.status}`);
			}

			const payload = (await response.json()) as MatchingResponse;
			setMatchingData(payload);
			return;
		} catch (error) {
			console.warn("Using fallback PanenLink mock data:", error);
			setMatchingData(fallbackMatchingData);
		} finally {
			setIsProcessing(false);
		}
	}

	const activeData = matchingData ?? fallbackMatchingData;

	return (
		<main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.14),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(148,163,184,0.18),_transparent_32%),linear-gradient(180deg,_#f8fafc_0%,_#eef4f1_100%)] text-slate-900">
			<div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
				<header className="mb-6 flex flex-col gap-4 rounded-3xl border border-slate-200/70 bg-white/80 px-5 py-4 shadow-sm backdrop-blur md:flex-row md:items-center md:justify-between">
					<div className="flex items-center gap-4">
						<div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-lg font-bold text-white shadow-lg shadow-emerald-600/20">
							P
						</div>
						<div>
							<div className="flex flex-wrap items-center gap-2">
								<h1 className="text-2xl font-semibold tracking-tight text-slate-950">
									PanenLink
								</h1>
								<Badge>COMPFEST MVP</Badge>
							</div>
							<p className="mt-1 text-sm text-slate-500">
								AI backhaul matching untuk menekan food loss hortikultura.
							</p>
						</div>
					</div>

					<div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
						<span className="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.15)]" />
						<div>
							<p className="font-medium text-slate-900">
								{isMockMode ? "Frontend V1 - Mock Mode" : "Frontend V1 - External API"}
							</p>
							<p className="text-xs text-slate-500">
								{isMockMode
									? "Deployable without backend. Set NEXT_PUBLIC_MATCH_API_URL when backend is live."
									: `Matching requests go to ${matchApiBaseUrl}/api/v1/match`}
							</p>
						</div>
					</div>
				</header>

				<div className="grid gap-6 lg:grid-cols-12">
					<div className="space-y-6 lg:col-span-5">
						<SectionShell
							title="Simulasi Chat WhatsApp"
							subtitle="Masukkan pesan petani untuk diproses oleh pipeline parsing dan matching."
						>
							<div className="space-y-4">
								<div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-4">
									<p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-700">
										Incoming message
									</p>
									<textarea
										value={chatMessage}
										onChange={(event) => setChatMessage(event.target.value)}
										className="mt-3 min-h-28 w-full resize-none rounded-2xl border border-emerald-100 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100"
										placeholder="Contoh: Saya ada 12 ton cabai rawit dari Garut siap kirim hari ini ke Pasar Induk Kramat Jati."
									/>
									<div className="mt-4 flex flex-wrap gap-3">
										<Button
											type="button"
											onClick={() => handleProcessPayload(chatMessage)}
											disabled={isProcessing}
											className="bg-emerald-600 text-white shadow-lg shadow-emerald-600/20 hover:bg-emerald-500"
										>
											{isProcessing ? "Processing..." : "Process Payload"}
										</Button>
										<Button
											type="button"
											onClick={() => setChatMessage(defaultMessage)}
											className="border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
										>
											Reset example
										</Button>
									</div>
								</div>

								<div className="grid gap-3 sm:grid-cols-3">
									<div className="rounded-2xl bg-slate-900 p-4 text-white">
										<p className="text-xs uppercase tracking-[0.24em] text-slate-400">Model</p>
										<p className="mt-2 text-lg font-semibold">mT5-LoRA</p>
										<p className="mt-1 text-sm text-slate-300">Parsing input chat into structured demand.</p>
									</div>
									<div className="rounded-2xl border border-slate-200 bg-white p-4">
										<p className="text-xs uppercase tracking-[0.24em] text-slate-500">Status</p>
										<p className="mt-2 text-lg font-semibold text-slate-950">
											{isProcessing ? "Matching" : "Idle"}
										</p>
										<p className="mt-1 text-sm text-slate-500">Synchronous local execution.</p>
									</div>
									<div className="rounded-2xl border border-slate-200 bg-white p-4">
										<p className="text-xs uppercase tracking-[0.24em] text-slate-500">Coverage</p>
										<p className="mt-2 text-lg font-semibold text-slate-950">Backhaul</p>
										<p className="mt-1 text-sm text-slate-500">Trucks returning empty with cargo fill.</p>
									</div>
								</div>
							</div>
						</SectionShell>

						<SectionShell
							title="Hasil Parsing LLM"
							subtitle="Output struktur dari mT5-LoRA sebelum optimisasi matching dilakukan."
						>
							<div className="space-y-4">
								<div className="grid gap-4 md:grid-cols-2">
									<div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
										<p className="text-xs uppercase tracking-[0.24em] text-slate-500">Commodity</p>
										<p className="mt-2 text-lg font-semibold text-slate-950">
											{activeData.parsed_farmer.commodity}
										</p>
										<p className="mt-1 text-sm text-slate-500">
											{formatNumber(activeData.parsed_farmer.volume_kg)} kg ready from {activeData.parsed_farmer.location_name}
										</p>
									</div>
									<div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
										<p className="text-xs uppercase tracking-[0.24em] text-slate-500">Destination</p>
										<p className="mt-2 text-lg font-semibold text-slate-950">
											{activeData.parsed_farmer.market_destination}
										</p>
										<p className="mt-1 text-sm text-slate-500">
											Spoilage window {activeData.parsed_farmer.spoilage_window_hours} jam.
										</p>
									</div>
								</div>

								<div className="grid gap-3 sm:grid-cols-3">
									<div className="rounded-2xl border border-slate-200 p-4">
										<p className="text-xs uppercase tracking-[0.24em] text-slate-500">Readiness</p>
										<p className="mt-2 text-base font-semibold text-slate-950">
											{activeData.parsed_farmer.readiness_date}
										</p>
									</div>
									<div className="rounded-2xl border border-slate-200 p-4">
										<p className="text-xs uppercase tracking-[0.24em] text-slate-500">Price / kg</p>
										<p className="mt-2 text-base font-semibold text-slate-950">
											{formatIdr(activeData.parsed_farmer.estimated_price_per_kg)}
										</p>
									</div>
									<div className="rounded-2xl border border-slate-200 p-4">
										<p className="text-xs uppercase tracking-[0.24em] text-slate-500">Coordinates</p>
										<p className="mt-2 text-base font-semibold text-slate-950">
											{activeData.parsed_farmer.coordinates[0].toFixed(4)}, {activeData.parsed_farmer.coordinates[1].toFixed(4)}
										</p>
									</div>
								</div>
							</div>
						</SectionShell>

						<SectionShell
							title="Pool Panen"
							subtitle="Kandidat suplai prioritas yang siap dipadankan dengan armada backhaul."
						>
							<div className="space-y-3">
								{poolEntries.map((entry) => (
									<div
										key={entry.title}
										className="flex items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-4 py-4"
									>
										<div>
											<p className="text-base font-semibold text-slate-950">{entry.title}</p>
											<p className="text-sm text-slate-500">{entry.location}</p>
										</div>
										<div className="text-right">
											<p className="text-sm font-semibold text-slate-900">{entry.volume}</p>
											<p className="text-xs text-emerald-700">{entry.urgency}</p>
										</div>
									</div>
								))}
							</div>
						</SectionShell>
					</div>

					<div className="space-y-6 lg:col-span-7">
						<SectionShell
							title="Visualisasi Peta VRP"
							subtitle="Render rute optimasi trucking backhaul untuk pickup panen dan pengiriman ke pasar."
						>
							<div className="grid gap-4 xl:grid-cols-[1.4fr_0.8fr]">
								<div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 p-4 text-white shadow-inner shadow-slate-950/20">
									<div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(16,185,129,0.22),_transparent_30%),radial-gradient(circle_at_bottom_left,_rgba(148,163,184,0.18),_transparent_26%)]" />
									<div className="relative flex items-center justify-between">
										<div>
											<p className="text-xs uppercase tracking-[0.28em] text-slate-300">Leaflet-ready canvas</p>
											<p className="mt-2 text-lg font-semibold">Backhaul VRP Overview</p>
										</div>
										<div className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-medium text-emerald-200">
											{routePolyline.length} waypoints
										</div>
									</div>

									<div className="relative mt-4 grid min-h-[420px] overflow-hidden rounded-3xl border border-white/10 bg-[linear-gradient(135deg,rgba(15,23,42,0.95),rgba(15,23,42,0.7))] p-4">
										<div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(148,163,184,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.14)_1px,transparent_1px)] [background-size:40px_40px]" />
										<div className="relative flex h-full flex-col justify-between">
											<div className="flex items-start justify-between gap-4">
												<div className="max-w-xs rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-4 backdrop-blur">
													<p className="text-xs uppercase tracking-[0.24em] text-emerald-200">Truck</p>
													<p className="mt-2 text-sm font-semibold text-white">
														{activeData.matched_truck.truck_id} • {activeData.matched_truck.driver_name}
													</p>
													<p className="mt-1 text-xs text-slate-300">{activeData.matched_truck.origin} to {activeData.matched_truck.destination}</p>
												</div>
												<div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-right">
													<p className="text-xs uppercase tracking-[0.24em] text-slate-400">Route state</p>
													<p className="mt-2 text-lg font-semibold text-white">Optimized</p>
												</div>
											</div>

											<div className="grid grid-cols-3 gap-3 pt-8 text-center">
												{activeData.optimized_route.map(([lat, lng], index) => (
													<div key={`${lat}-${lng}-${index}`} className="rounded-2xl border border-white/10 bg-white/5 px-3 py-4">
														<p className="text-[11px] uppercase tracking-[0.24em] text-slate-400">
															Stop {index + 1}
														</p>
														<p className="mt-2 text-sm font-semibold text-white">
															{lat.toFixed(4)}, {lng.toFixed(4)}
														</p>
													</div>
												))}
											</div>
										</div>
									</div>
								</div>

								<div className="space-y-4">
									<div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
										<p className="text-xs uppercase tracking-[0.28em] text-slate-500">Matched truck</p>
										<p className="mt-2 text-xl font-semibold text-slate-950">{activeData.matched_truck.driver_name}</p>
										<p className="text-sm text-slate-500">{activeData.matched_truck.truck_id}</p>
										<div className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
											Capacity {formatNumber(activeData.matched_truck.capacity_kg)} kg
										</div>
									</div>

									<div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
										<p className="text-xs uppercase tracking-[0.28em] text-slate-500">Route stats</p>
										<div className="mt-4 space-y-3 text-sm text-slate-600">
											<div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
												<span>Polyline points</span>
												<span className="font-semibold text-slate-950">{routePolyline.length}</span>
											</div>
											<div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
												<span>Pickup batch</span>
												<span className="font-semibold text-slate-950">1 farmer cluster</span>
											</div>
											<div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
												<span>Market target</span>
												<span className="font-semibold text-slate-950">{activeData.parsed_farmer.market_destination}</span>
											</div>
										</div>
									</div>
								</div>
							</div>
						</SectionShell>

						<SectionShell
							title="Dashboard Impact Metrics"
							subtitle="Dampak finansial, operasional, dan emisi dari matching PanenLink."
						>
							<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
								<MetricCard
									label="Regular Cost"
									value={formatIdr(activeData.metrics.cost_regular_idr)}
									hint="Baseline logistik tanpa matching backhaul"
								/>
								<MetricCard
									label="PanenLink Cost"
									value={formatIdr(activeData.metrics.cost_panenlink_idr)}
									hint="Biaya rute teroptimasi dan terpadankan"
								/>
								<MetricCard
									label="Savings"
									value={`${activeData.metrics.savings_percentage}%`}
									hint="Efisiensi biaya dari backhaul matching"
								/>
								<MetricCard
									label="Carbon Reduced"
									value={`${formatNumber(activeData.metrics.carbon_reduced_kg)} kg`}
									hint="Estimasi pengurangan emisi transport"
								/>
							</div>

							<div className="mt-4 grid gap-4 md:grid-cols-2">
								<div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-5">
									<p className="text-xs uppercase tracking-[0.24em] text-emerald-700">Food loss protection</p>
									<p className="mt-2 text-2xl font-semibold text-slate-950">
										{activeData.metrics.hours_saved_before_spoilage} jam saved
									</p>
									<p className="mt-1 text-sm text-slate-600">
										Menambah buffer kritis sebelum produk melewati spoilage window.
									</p>
								</div>
								<div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
									<p className="text-xs uppercase tracking-[0.24em] text-slate-500">Matching summary</p>
									<p className="mt-2 text-base font-medium text-slate-950">
										{activeData.parsed_farmer.commodity} dipadankan ke armada kosong terdekat untuk mempercepat distribusi dan menekan waste.
									</p>
								</div>
							</div>
						</SectionShell>
					</div>
				</div>
			</div>
		</main>
	);
}
