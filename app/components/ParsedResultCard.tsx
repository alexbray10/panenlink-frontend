import type { FarmerParsedInput } from "../types/panenlink";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

export interface ParsedResultCardProps {
  data: FarmerParsedInput;
}

function formatNumber(value: number) {
  return new Intl.NumberFormat("id-ID").format(value);
}

function toCommodityLabel(commodity: string) {
  return commodity
    .replace(/\b\w/g, (character) => character.toUpperCase())
    .replace(/rawit/i, "Rawit")
    .replace(/merah/i, "Merah");
}

export function ParsedResultCard({ data }: ParsedResultCardProps) {
  return (
    <Card className="border-slate-200/70 bg-white/85">
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle>Hasil Parsing LLM</CardTitle>
            <CardDescription>Ekstraksi struktur dari pesan WhatsApp menggunakan model mT5-small + LoRA.</CardDescription>
          </div>
          <Badge className="border-emerald-200 bg-emerald-50 text-emerald-700">mT5-small + LoRA Extracted</Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <ComparisonTile
            label="Komoditas"
            value={toCommodityLabel(data.commodity)}
            hint="Contoh ekstraksi: Cabe Merah Keriting"
          />
          <ComparisonTile
            label="Volume Terkonversi"
            value={`${formatNumber(data.volume_kg)} kg`}
            hint="Contoh input: 3 kuintal → 300 kg"
          />
          <ComparisonTile
            label="Lokasi & Koordinat"
            value={data.location_name}
            hint={`${data.coordinates[0].toFixed(2)}, ${data.coordinates[1].toFixed(2)} • contoh: Ciwidey [-7.09, 107.45]`}
          />
          <ComparisonTile
            label="Jendela Waktu / Risk"
            value={`${data.spoilage_window_hours} Jam`}
            hint="Berdasarkan model Q10 pasca-panen"
          />
        </div>

        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">Pasar tujuan rekomendasi</p>
              <p className="mt-1 text-lg font-semibold text-slate-950">{data.market_destination}</p>
            </div>
            <div className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-500 shadow-sm ring-1 ring-slate-100">
              Reranked by PIHPS signal
            </div>
          </div>
          <p className="mt-3 text-sm text-slate-500">
            Rekomendasi pasar disusun dari prioritas jarak, kebutuhan komoditas, dan sinyal harga harian.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

function ComparisonTile({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">{label}</p>
      <p className="mt-2 text-base font-semibold text-slate-950">{value}</p>
      <p className="mt-1 text-sm text-slate-500">{hint}</p>
    </div>
  );
}