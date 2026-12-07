import { PageHeader } from "@/components/page-header";
import { NewExperimentForm } from "@/components/new-experiment-form";

export default function NewExperimentPage() {
  return <><PageHeader title="Create New Experiment" description="Configure a computational experiment to explore predicted cellular responses." /><NewExperimentForm /></>;
}
