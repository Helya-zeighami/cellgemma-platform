import { cn } from "@/lib/utils";
import type { ExperimentStatus } from "@/lib/mock-data";

const styles: Record<ExperimentStatus | "Demo" | "Compatible" | "Unavailable", string> = {
  Completed: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Running: "border-blue-200 bg-blue-50 text-blue-700",
  Failed: "border-red-200 bg-red-50 text-red-700",
  Draft: "border-slate-200 bg-slate-50 text-slate-600",
  Demo: "border-amber-200 bg-amber-50 text-amber-700",
  Compatible: "border-teal-200 bg-teal-50 text-teal-700",
  Unavailable: "border-slate-200 bg-slate-50 text-slate-500",
};

export function Badge({ label, className }: { label: keyof typeof styles; className?: string }) {
  return <span className={cn("inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold", styles[label], className)}>{label}</span>;
}
