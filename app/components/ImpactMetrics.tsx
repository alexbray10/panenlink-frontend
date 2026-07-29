import { DollarSign, Leaf, TrendingDown, Truck } from "lucide-react";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";

export interface ImpactMetricsProps {
	regularShippingCostIdr?: number;
	panenlinkCostIdr?: number;
	driverAdditionalRevenueIdr?: number;
	carbonReducedKg?: number;
	rescuedTonnage?: number;
}

function formatRupiah(value: number) {
	return new Intl.NumberFormat("id-ID", {
		style: "currency",
		currency: "IDR",
		maximumFractionDigits: 0,
	}).format(value);
}

function formatNumber(value: number) {
	return new Intl.NumberFormat("id-ID", {
		maximumFractionDigits: 1,
	}).format(value);
}

function MetricCard({
	icon,
	title,
	value,
	description,
	tone = "slate",
	progressValue,
}: {
	icon: React.ReactNode;
	title: string;
	value: string;
	description: string;
	tone?: "slate" | "emerald";
	progressValue?: number;
}) {
	const accentClass =
		tone === "emerald"
			? "border-emerald-200 bg-emerald-50/80 text-emerald-700"
			: "border-slate-200 bg-slate-50 text-slate-700";

	return (
		<Card className={`h-full border ${accentClass}`}>
			<CardHeader className="space-y-3 pb-0">
				<div className="flex items-center justify-between gap-3">
					<div className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${accentClass}`}>
						{icon}
					</div>
					{progressValue !== undefined ? (
						<span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-600 shadow-sm ring-1 ring-slate-100">
							KPI
						</span>
					) : null}
				</div>
				<div>
					<CardTitle className="text-base">{title}</CardTitle>
					<CardDescription>{description}</CardDescription>
				</div>
			</CardHeader>

			<CardContent className="space-y-4 pt-4">
				<p className="text-2xl font-semibold tracking-tight text-slate-950">{value}</p>
				{progressValue !== undefined ? <Progress value={progressValue} /> : null}
			</CardContent>
		</Card>
	);
}

export function ImpactMetrics({
	regularShippingCostIdr = 1200000,
	panenlinkCostIdr = 600000,
	driverAdditionalRevenueIdr = 250000,
	carbonReducedKg = 128.5,
	rescuedTonnage = 3.2,
}: ImpactMetricsProps) {
	const savingsPercentage =
		((regularShippingCostIdr - panenlinkCostIdr) / regularShippingCostIdr) * 100;
	const costEfficiencyProgress = Math.round(Math.max(0, Math.min(100, savingsPercentage)));

	return (
		<section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
			<Card className="overflow-hidden border-emerald-200 bg-white md:col-span-2 xl:col-span-2">
				<CardHeader className="space-y-4">
					<div className="flex items-start justify-between gap-3">
						<div className="flex items-center gap-3">
							<div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-600/20">
								<TrendingDown className="h-5 w-5" />
							</div>
							<div>
								<CardTitle className="text-lg">Perbandingan Biaya Ongkos</CardTitle>
								<CardDescription>Sometrik regular vs PanenLink backhaul near-zero marginal cost.</CardDescription>
							</div>
						</div>
						<Badge className="border-emerald-200 bg-emerald-50 px-4 py-2 text-sm text-emerald-700">Hemat {formatNumber(savingsPercentage)}%</Badge>
					</div>
				</CardHeader>

				<CardContent className="space-y-4 pt-0">
					<div className="grid gap-3 sm:grid-cols-2">
						<div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
							<p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Biaya Pengiriman Reguler</p>
							<p className="mt-2 text-2xl font-semibold text-slate-950">{formatRupiah(regularShippingCostIdr)}</p>
							<p className="mt-1 text-sm text-slate-500">Sometrik baseline ongkos armada.</p>
						</div>
						<div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-4">
							<p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">Biaya PanenLink</p>
							<p className="mt-2 text-2xl font-semibold text-slate-950">{formatRupiah(panenlinkCostIdr)}</p>
							<p className="mt-1 text-sm text-slate-600">Backhaul near-zero marginal cost.</p>
						</div>
					</div>

					<div className="space-y-2 rounded-3xl border border-slate-200 bg-white p-4">
						<div className="flex items-center justify-between gap-3 text-sm text-slate-500">
							<span>Efisiensi biaya</span>
							<span className="font-semibold text-slate-950">{formatNumber(savingsPercentage)}%</span>
						</div>
						<Progress value={costEfficiencyProgress} />
					</div>
				</CardContent>
			</Card>

			<MetricCard
				icon={<DollarSign className="h-5 w-5" />}
				title="Keuntungan Driver"
				value={formatRupiah(driverAdditionalRevenueIdr)}
				description="Revenue tambahan leg balik truk dari kapasitas kosong yang terisi."
				progressValue={72}
			/>

			<MetricCard
				icon={<Leaf className="h-5 w-5" />}
				title="Dampak Lingkungan"
				value={`${formatNumber(carbonReducedKg)} kg CO2`}
				description="Karbon reduksi dari efisiensi kilometer kosong dan rute teroptimasi."
				tone="emerald"
				progressValue={84}
			/>

			<MetricCard
				icon={<Truck className="h-5 w-5" />}
				title="Penyelamatan Susut Panen"
				value={`${formatNumber(rescuedTonnage)} ton`}
				description="Estimasi tonase yang diselamatkan sebelum spoilage window habis."
				progressValue={58}
			/>
		</section>
	);
}
