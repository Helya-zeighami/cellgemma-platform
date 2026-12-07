import { PageHeader } from "@/components/page-header";
import { GeneExplorer } from "@/components/gene-explorer";

export default function GeneExplorerPage() {
  return <><PageHeader title="Gene Explorer" description="Inspect demonstration gene-level predictions and compare values across research experiments." /><GeneExplorer /></>;
}
