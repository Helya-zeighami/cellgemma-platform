import Link from "next/link";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { ExperimentsTable } from "@/components/experiments-table";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function ExperimentsPage() {
  return <><PageHeader title="Experiments" description="Review computational runs, configurations, and demonstration results." action={<Button asChild><Link href="/experiments/new"><Plus size={16} />New Experiment</Link></Button>} /><Card className="overflow-hidden"><ExperimentsTable searchable /></Card></>;
}
