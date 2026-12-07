"use client";

import Link from "next/link";
import { ArrowUpDown, ChevronRight, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { experiments, type Experiment } from "@/lib/mock-data";

export function ExperimentsTable({ searchable = false, rows = experiments }: { searchable?: boolean; rows?: Experiment[] }) {
  const [query, setQuery] = useState("");
  const [ascending, setAscending] = useState(false);
  const visible = useMemo(() => {
    const filtered = rows.filter((row) => `${row.name} ${row.dataset} ${row.perturbation}`.toLowerCase().includes(query.toLowerCase()));
    return [...filtered].sort((a, b) => ascending ? a.name.localeCompare(b.name) : b.created.localeCompare(a.created));
  }, [ascending, query, rows]);

  return (
    <div>
      {searchable && (
        <div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-sm flex-1"><Search size={15} className="absolute left-3 top-3 text-slate-400" /><Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search experiments" className="pl-9" /></div>
          <button onClick={() => setAscending((value) => !value)} className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 px-3 text-sm font-medium text-slate-600 hover:bg-slate-50"><ArrowUpDown size={15} />Sort by name</button>
        </div>
      )}
      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full min-w-[880px] border-collapse text-left">
          <thead><tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-500"><th className="px-5 py-3.5">Experiment</th><th className="px-4 py-3.5">Dataset</th><th className="px-4 py-3.5">Perturbation</th><th className="px-4 py-3.5">Cell type</th><th className="px-4 py-3.5">Status</th><th className="px-4 py-3.5">Created</th><th className="px-4 py-3.5"><span className="sr-only">Action</span></th></tr></thead>
          <tbody className="divide-y divide-slate-100">
            {visible.map((experiment) => (
              <tr key={experiment.id} className="group bg-white text-sm hover:bg-slate-50/60">
                <td className="px-5 py-4"><Link href={experiment.id === "demo-panobinostat" ? "/experiments/demo-panobinostat" : "/experiments"} className="font-semibold text-slate-900 group-hover:text-[#285d8f]">{experiment.name}</Link></td>
                <td className="px-4 py-4 text-slate-600">{experiment.dataset}</td><td className="px-4 py-4 text-slate-600">{experiment.perturbation}</td><td className="px-4 py-4 font-mono text-xs text-slate-600">{experiment.cellType}</td><td className="px-4 py-4"><Badge label={experiment.status} /></td><td className="px-4 py-4 text-slate-500">{experiment.created}</td><td className="px-4 py-4"><ChevronRight size={16} className="text-slate-300 group-hover:text-slate-500" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!visible.length && <p className="p-10 text-center text-sm text-slate-500">No experiments match your search.</p>}
    </div>
  );
}
