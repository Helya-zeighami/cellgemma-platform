"use client";

import { useMemo, useState } from "react";
import { CartesianGrid, Legend, Line, ReferenceLine, ResponsiveContainer, Scatter, ScatterChart, Tooltip, XAxis, YAxis } from "recharts";
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, Download, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { geneResults, scatterData, type GeneResult } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type Tab = "Overview" | "Gene Expression" | "Upregulated Genes" | "Downregulated Genes" | "Reference Comparison";
const tabs: Tab[] = ["Overview", "Gene Expression", "Upregulated Genes", "Downregulated Genes", "Reference Comparison"];

function ChartFrame({ comparison = false }: { comparison?: boolean }) {
  const up = scatterData.filter((point) => point.direction === "Upregulated").map((point) => ({ ...point, x: comparison ? point.observed : point.baseline, y: point.predicted }));
  const down = scatterData.filter((point) => point.direction === "Downregulated").map((point) => ({ ...point, x: comparison ? point.observed : point.baseline, y: point.predicted }));
  const stable = scatterData.filter((point) => point.direction === "Stable").map((point) => ({ ...point, x: comparison ? point.observed : point.baseline, y: point.predicted }));
  return (
    <div className="h-[390px] w-full" aria-label={comparison ? "Predicted versus observed demonstration scatter plot" : "Baseline versus predicted demonstration scatter plot"}>
      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart margin={{ top: 20, right: 24, bottom: 32, left: 12 }}>
          <CartesianGrid stroke="#e8ebef" strokeDasharray="3 3" />
          <XAxis type="number" dataKey="x" domain={[2, 9]} tick={{ fill: "#667085", fontSize: 11 }} label={{ value: comparison ? "Observed expression" : "Baseline expression", position: "insideBottom", offset: -20, fill: "#667085", fontSize: 12 }} />
          <YAxis type="number" dataKey="y" domain={[2, 9]} tick={{ fill: "#667085", fontSize: 11 }} label={{ value: "Predicted expression", angle: -90, position: "insideLeft", fill: "#667085", fontSize: 12 }} />
          <Tooltip cursor={{ strokeDasharray: "3 3" }} contentStyle={{ borderRadius: 10, borderColor: "#dfe3e8", fontSize: 12 }} formatter={(value, name) => [typeof value === "number" ? value.toFixed(2) : value, name === "y" ? "Predicted" : comparison ? "Observed" : "Baseline"]} labelFormatter={(_, payload) => payload?.[0]?.payload?.gene ?? "Gene"} />
          <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ fontSize: 12, paddingBottom: 16 }} />
          {comparison && <ReferenceLine segment={[{ x: 2, y: 2 }, { x: 9, y: 9 }]} stroke="#94a3b8" strokeDasharray="5 5" />}
          <Scatter name="Upregulated" data={up} fill="#17857a" />
          <Scatter name="Downregulated" data={down} fill="#c45e56" />
          <Scatter name="Stable" data={stable} fill="#94a3b8" />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}

function GeneTable({ direction }: { direction: "Upregulated" | "Downregulated" }) {
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<keyof GeneResult>("rank");
  const [ascending, setAscending] = useState(true);
  const data = useMemo(() => geneResults.filter((gene) => gene.direction === direction && gene.symbol.toLowerCase().includes(query.toLowerCase())).sort((a, b) => { const left = a[sortKey]; const right = b[sortKey]; if (typeof left === "number" && typeof right === "number") return ascending ? left - right : right - left; return String(left).localeCompare(String(right)) * (ascending ? 1 : -1); }), [ascending, direction, query, sortKey]);
  function sort(key: keyof GeneResult) { if (sortKey === key) setAscending((value) => !value); else { setSortKey(key); setAscending(true); } }
  function exportCsv() {
    const rows = [["Gene symbol", "Predicted expression", "Predicted log-fold change", "Prediction rank", "Reference value"], ...data.map((gene) => [gene.symbol, gene.predictedExpression, gene.logFoldChange, gene.rank, gene.referenceValue ?? "Not available"])];
    const url = URL.createObjectURL(new Blob([rows.map((row) => row.join(",")).join("\n")], { type: "text/csv" }));
    const link = document.createElement("a"); link.href = url; link.download = `oncopilot-${direction.toLowerCase()}-demo.csv`; link.click(); URL.revokeObjectURL(url);
  }
  const headers: { label: string; key: keyof GeneResult }[] = [{ label: "Gene symbol", key: "symbol" }, { label: "Predicted expression", key: "predictedExpression" }, { label: "Predicted log-fold change", key: "logFoldChange" }, { label: "Prediction rank", key: "rank" }, { label: "Reference value", key: "referenceValue" }];
  return <Card className="overflow-hidden"><div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between"><div className="relative max-w-sm flex-1"><Search size={15} className="absolute left-3 top-3 text-slate-400" /><Input aria-label="Search gene symbol" className="pl-9" placeholder="Search gene symbol" value={query} onChange={(event) => setQuery(event.target.value)} /></div><Button variant="outline" onClick={exportCsv}><Download size={15} />Export CSV</Button></div><div className="overflow-x-auto"><table className="w-full min-w-[800px] text-left"><thead><tr className="border-b border-slate-200 bg-slate-50/70">{headers.map((header) => <th key={header.key} className="px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.05em] text-slate-500"><button onClick={() => sort(header.key)} className="flex items-center gap-1.5">{header.label}<ArrowUpDown size={11} /></button></th>)}</tr></thead><tbody className="divide-y divide-slate-100">{data.map((gene) => <tr key={gene.symbol} className="text-sm hover:bg-slate-50"><td className="px-5 py-4 font-mono font-semibold text-slate-900">{gene.symbol}</td><td className="px-5 py-4 tabular-nums text-slate-600">{gene.predictedExpression.toFixed(2)}</td><td className={cn("px-5 py-4 font-semibold tabular-nums", gene.logFoldChange > 0 ? "text-teal-700" : "text-[#b44f48]")}>{gene.logFoldChange > 0 ? "+" : ""}{gene.logFoldChange.toFixed(2)}</td><td className="px-5 py-4 tabular-nums text-slate-600">{gene.rank}</td><td className="px-5 py-4 tabular-nums text-slate-500">{gene.referenceValue?.toFixed(2) ?? "Not available"}</td></tr>)}</tbody></table></div><div className="flex items-center justify-between border-t border-slate-200 px-5 py-3 text-xs text-slate-500"><span>Showing {data.length} demonstration genes</span><div className="flex items-center gap-2"><button disabled className="rounded-md border border-slate-200 p-1.5 disabled:opacity-40"><ChevronLeft size={14} /></button><span>Page 1 of 1</span><button disabled className="rounded-md border border-slate-200 p-1.5 disabled:opacity-40"><ChevronRight size={14} /></button></div></div></Card>;
}

export function ResultsView() {
  const [tab, setTab] = useState<Tab>("Overview");
  return (
    <div>
      <div className="mb-6 overflow-x-auto border-b border-slate-200 scrollbar-thin"><div className="flex min-w-max gap-7">{tabs.map((item) => <button key={item} onClick={() => setTab(item)} className={cn("border-b-2 px-0.5 pb-3 text-sm font-semibold", tab === item ? "border-[#285d8f] text-[#285d8f]" : "border-transparent text-slate-500 hover:text-slate-800")}>{item}</button>)}</div></div>
      {tab === "Overview" && <div className="space-y-5"><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[{ label: "Genes analyzed", value: "20,000", note: "Demonstration count" }, { label: "Upregulated", value: "248", note: "Simulated output", up: true }, { label: "Downregulated", value: "193", note: "Simulated output", down: true }, { label: "Reference comparison", value: "Available", note: "Sample measurements" }].map((item) => <Card key={item.label}><CardContent className="p-5"><p className="text-sm text-slate-500">{item.label}</p><div className="mt-4 flex items-center gap-2">{item.up && <ArrowUp size={17} className="text-teal-600" />}{item.down && <ArrowDown size={17} className="text-[#c45e56]" />}<p className="text-2xl font-bold tracking-[-0.03em] text-slate-950">{item.value}</p></div><p className="mt-1 text-xs text-slate-400">{item.note}</p></CardContent></Card>)}</div><Card><CardHeader><div><h2 className="font-semibold text-slate-950">Predicted expression changes</h2><p className="mt-1 text-sm text-slate-500">Baseline versus predicted expression · demonstration data</p></div></CardHeader><CardContent><ChartFrame /></CardContent></Card></div>}
      {tab === "Gene Expression" && <Card><CardHeader><div><h2 className="font-semibold text-slate-950">Gene expression landscape</h2><p className="mt-1 text-sm text-slate-500">Hover over a point to inspect the gene and sample values.</p></div></CardHeader><CardContent><ChartFrame /></CardContent></Card>}
      {tab === "Upregulated Genes" && <GeneTable direction="Upregulated" />}
      {tab === "Downregulated Genes" && <GeneTable direction="Downregulated" />}
      {tab === "Reference Comparison" && <div className="space-y-5"><div className="rounded-lg border border-blue-100 bg-blue-50/60 p-4 text-sm leading-6 text-blue-800">This prototype distinguishes simulated model predictions from simulated reference measurements. Correlation is intentionally not displayed because it has not been calculated from real output.</div><Card><CardHeader><div><h2 className="font-semibold text-slate-950">Predicted versus observed expression</h2><p className="mt-1 text-sm text-slate-500">Demonstration comparison · points near the diagonal have similar values.</p></div></CardHeader><CardContent><ChartFrame comparison /></CardContent></Card></div>}
    </div>
  );
}
