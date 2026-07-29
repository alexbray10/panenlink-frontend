"use client";

import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Textarea } from "./ui/textarea";

const QUICK_PRESETS = [
  "Pak, cabe merah keriting siap panen kamis kira2 3 kuintal di Ciwidey, tolong angkut",
  "Panen tomat 500kg pengalengan jumat pagi, butuh truk arah jakarta",
  "Bawang merah brebes 1 ton siap sabtu, kirim ke pasar induk kramat jati",
];

export interface WhatsAppSimulationProps {
  isProcessing: boolean;
  onProcess: (message: string) => void | Promise<void>;
  defaultMessage?: string;
}

export function WhatsAppSimulation({
  isProcessing,
  onProcess,
  defaultMessage = QUICK_PRESETS[0],
}: WhatsAppSimulationProps) {
  const [message, setMessage] = useState(defaultMessage);

  function handlePresetClick(preset: string) {
    setMessage(preset);
  }

  return (
    <Card className="overflow-hidden border-slate-200/70 bg-white/85">
      <CardHeader>
        <div className="flex items-center justify-between gap-3">
          <div>
            <CardTitle>Simulasi WhatsApp</CardTitle>
            <CardDescription>Masukkan pesan petani untuk diproses oleh AI matching.</CardDescription>
          </div>
          <Badge className="border-emerald-200 bg-emerald-50 text-emerald-700">Backhaul Intake</Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-inner shadow-slate-900/5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">WhatsApp</p>
              <p className="mt-1 text-sm text-slate-500">Percakapan masuk dari petani hortikultura.</p>
            </div>
            <div className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-500 shadow-sm">
              Live prompt
            </div>
          </div>

          <div className="mt-4 space-y-3">
            <div className="max-w-[90%] rounded-3xl rounded-bl-md bg-emerald-600 px-4 py-3 text-sm text-white shadow-sm">
              Siap, kirim detail panen supaya PanenLink bisa cari truk kosong terdekat.
            </div>
            <div className="ml-auto max-w-[90%] rounded-3xl rounded-br-md bg-white px-4 py-3 text-sm text-slate-700 shadow-sm ring-1 ring-slate-100">
              {message}
            </div>
          </div>
        </div>

        <div className="grid gap-2 sm:grid-cols-3">
          {QUICK_PRESETS.map((preset, index) => (
            <Button
              key={preset}
              type="button"
              onClick={() => handlePresetClick(preset)}
              className="h-auto rounded-2xl border border-slate-200 bg-white px-3 py-3 text-left text-xs font-medium text-slate-700 hover:bg-emerald-50"
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-slate-400">Preset {index + 1}</p>
                <p className="mt-1 line-clamp-3">{preset}</p>
              </div>
            </Button>
          ))}
        </div>

        <Textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Tulis pesan WhatsApp petani di sini..."
        />

        <Button
          type="button"
          onClick={() => onProcess(message)}
          disabled={isProcessing}
          className="w-full bg-emerald-600 text-white shadow-lg shadow-emerald-600/20 hover:bg-emerald-500"
        >
          {isProcessing ? (
            <>
              <span className="mr-2 inline-flex h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Memproses...
            </>
          ) : (
            <>
              <SparklesIcon />
              <span className="ml-2">Proses AI Matching</span>
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
}

function SparklesIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
      <path d="M12 2l1.7 4.3L18 8l-4.3 1.7L12 14l-1.7-4.3L6 8l4.3-1.7L12 2z" />
      <path d="M19 12l.9 2.1L22 15l-2.1.9L19 18l-.9-2.1L16 15l2.1-.9L19 12z" />
      <path d="M5 14l1.2 2.8L9 18l-2.8 1.2L5 22l-1.2-2.8L1 18l2.8-1.2L5 14z" />
    </svg>
  );
}