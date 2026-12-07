import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Database, Dna, FlaskConical, Layers3, Plus, ServerCog } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ExperimentsTable } from "@/components/experiments-table";
import { PageHeader } from "@/components/page-header";

const metrics = [
  { label: "Total experiments", value: "24", note: "Sample workspace", icon: FlaskConical },
  { label: "Completed", value: "18", note: "75% completion rate", icon: CheckCircle2 },
  { label: "Datasets available", value: "1", note: "2 under review", icon: Database },
  { label: "Model status", value: "Offline", note: "Frontend prototype", icon: ServerCog },
];

const resources = [
  { title: "Dataset library", description: "Review source, scope, and compatibility information.", href: "/datasets", icon: Layers3 },
  { title: "Gene explorer", description: "Inspect demonstration expression values across experiments.", href: "/genes", icon: Dna },
  { title: "Model documentation", description: "Understand the planned CellGemma research workflow.", href: "/documentation", icon: BookOpen },
];

export default function DashboardPage() {
  return (
    <>
      <PageHeader title="Research Overview" description="Explore cellular responses and manage your computational experiments." action={<Button asChild size="lg"><Link href="/experiments/new"><Plus size={16} />New Experiment</Link></Button>} />
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Sample workspace metrics">
        {metrics.map((metric) => { const Icon = metric.icon; return <Card key={metric.label}><CardContent className="p-5"><div className="flex items-start justify-between"><p className="text-sm font-medium text-slate-500">{metric.label}</p><span className="grid h-8 w-8 place-items-center rounded-lg bg-[#eef4f9] text-[#285d8f]"><Icon size={16} /></span></div><p className="mt-5 text-3xl font-bold tracking-[-0.04em] text-slate-950">{metric.value}</p><p className="mt-1 text-xs text-slate-400">{metric.note} · demo data</p></CardContent></Card>; })}
      </section>

      <Card className="mt-6 overflow-hidden">
        <CardHeader><div><h2 className="font-semibold text-slate-950">Recent Experiments</h2><p className="mt-1 text-sm text-slate-500">Latest activity in this demonstration workspace.</p></div><Button asChild variant="outline" size="sm"><Link href="/experiments">View all <ArrowRight size={14} /></Link></Button></CardHeader>
        <ExperimentsTable rows={undefined} />
      </Card>

      <section className="mt-8">
        <div className="mb-4"><h2 className="font-semibold text-slate-950">Explore the Science</h2><p className="mt-1 text-sm text-slate-500">Move between the evidence, model context, and research outputs.</p></div>
        <div className="grid gap-4 lg:grid-cols-3">{resources.map((resource) => { const Icon = resource.icon; return <Link key={resource.title} href={resource.href} className="group rounded-xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"><span className="grid h-9 w-9 place-items-center rounded-lg bg-slate-100 text-slate-600"><Icon size={17} /></span><h3 className="mt-5 font-semibold text-slate-900">{resource.title}</h3><p className="mt-1 text-sm leading-6 text-slate-500">{resource.description}</p><span className="mt-4 flex items-center gap-1 text-xs font-semibold text-[#285d8f]">Open resource <ArrowRight size={13} className="transition group-hover:translate-x-0.5" /></span></Link>; })}</div>
      </section>
    </>
  );
}
