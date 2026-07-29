import dynamic from "next/dynamic";
import type { RouteMapProps } from "./RouteMapClient";

const RouteMapClient = dynamic(
  () => import("./RouteMapClient").then((module) => module.RouteMapClient),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[520px] items-center justify-center rounded-3xl border border-slate-200 bg-slate-50 text-sm text-slate-500">
        Memuat peta VRP...
      </div>
    ),
  },
);

export default function RouteMap(props: RouteMapProps) {
  return <RouteMapClient {...props} />;
}