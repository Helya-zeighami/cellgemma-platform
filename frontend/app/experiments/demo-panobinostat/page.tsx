import { CalendarDays, Database, FlaskConical, Microscope, ServerCog } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ResultsView } from "@/components/results-view";

export default function ExperimentResultsPage() {
  const details = [{ label: "Dataset", value: "Tahoe-100M", icon: Database }, { label: "Perturbation", value: "Panobinostat · 0.5 µM", icon: FlaskConical }, { label: "Cell type", value: "A549", icon: Microscope }, { label: "Model", value: "CellGemma E4B · demo", icon: ServerCog }, { label: "Created", value: "Dec 06, 2026", icon: CalendarDays }];
  return <><div className="mb-6"><div className="flex flex-wrap items-center gap-2"><Badge label="Completed" /><Badge label="Demo" /></div><h1 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-slate-950 sm:text-[28px]">Panobinostat response analysis</h1><p className="mt-1.5 text-sm leading-6 text-slate-500">Demonstration results for the initial Tahoe-compatible drug perturbation workflow.</p></div><div className="mb-7 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2 xl:grid-cols-5">{details.map((detail) => { const Icon = detail.icon; return <div key={detail.label} className="bg-white p-4"><div className="flex items-center gap-2 text-xs text-slate-400"><Icon size={13} />{detail.label}</div><p className="mt-2 text-sm font-semibold text-slate-800">{detail.value}</p></div>; })}</div><ResultsView /></>;
}
