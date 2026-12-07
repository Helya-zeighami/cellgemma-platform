export type ExperimentStatus = "Completed" | "Running" | "Failed" | "Draft";

export interface Experiment {
  id: string;
  name: string;
  dataset: string;
  perturbation: string;
  cellType: string;
  status: ExperimentStatus;
  created: string;
}

export interface GeneResult {
  symbol: string;
  predictedExpression: number;
  logFoldChange: number;
  rank: number;
  referenceValue: number | null;
  direction: "Upregulated" | "Downregulated";
}

export interface Dataset {
  name: string;
  description: string;
  source: string;
  organism: string;
  perturbationType: string;
  compatibility: "Verified prototype" | "Under review" | "Coming soon";
  cells: string | null;
}

export const experiments: Experiment[] = [
  {
    id: "demo-panobinostat",
    name: "Panobinostat response analysis",
    dataset: "Tahoe-100M",
    perturbation: "Panobinostat · 0.5 µM",
    cellType: "A549",
    status: "Completed",
    created: "Dec 06, 2026",
  },
  {
    id: "drug-perturbation",
    name: "Drug perturbation exploration",
    dataset: "Tahoe-100M",
    perturbation: "Compound panel",
    cellType: "A549",
    status: "Running",
    created: "Dec 05, 2026",
  },
  {
    id: "tahoe-baseline",
    name: "Tahoe baseline comparison",
    dataset: "Tahoe-100M",
    perturbation: "DMSO control",
    cellType: "A549",
    status: "Draft",
    created: "Dec 04, 2026",
  },
  {
    id: "decoder-check",
    name: "Decoder compatibility check",
    dataset: "Tahoe-100M",
    perturbation: "Panobinostat · 0.5 µM",
    cellType: "A549",
    status: "Failed",
    created: "Dec 03, 2026",
  },
];

export const datasets: Dataset[] = [
  {
    name: "Tahoe-100M",
    description: "Single-cell drug perturbation dataset used by the initial OncoPilot workflow.",
    source: "Tahoe Bio",
    organism: "Human",
    perturbationType: "Small molecules",
    compatibility: "Verified prototype",
    cells: null,
  },
  {
    name: "SciPlex 3",
    description: "Single-cell chemical perturbation resource. Integration is not yet verified.",
    source: "Public research dataset",
    organism: "Human",
    perturbationType: "Small molecules",
    compatibility: "Under review",
    cells: null,
  },
  {
    name: "LINCS L1000",
    description: "Gene-expression perturbation resource with a distinct measurement technology.",
    source: "NIH LINCS",
    organism: "Human",
    perturbationType: "Small molecules",
    compatibility: "Coming soon",
    cells: null,
  },
];

export const geneResults: GeneResult[] = [
  { symbol: "CDKN1A", predictedExpression: 8.42, logFoldChange: 2.14, rank: 1, referenceValue: 7.88, direction: "Upregulated" },
  { symbol: "GADD45A", predictedExpression: 7.91, logFoldChange: 1.82, rank: 2, referenceValue: 7.43, direction: "Upregulated" },
  { symbol: "HMOX1", predictedExpression: 7.35, logFoldChange: 1.47, rank: 3, referenceValue: 6.92, direction: "Upregulated" },
  { symbol: "ATF3", predictedExpression: 6.84, logFoldChange: 1.21, rank: 4, referenceValue: null, direction: "Upregulated" },
  { symbol: "JUN", predictedExpression: 6.52, logFoldChange: 0.96, rank: 5, referenceValue: 6.18, direction: "Upregulated" },
  { symbol: "MYC", predictedExpression: 3.11, logFoldChange: -1.72, rank: 1, referenceValue: 3.48, direction: "Downregulated" },
  { symbol: "MKI67", predictedExpression: 2.87, logFoldChange: -1.46, rank: 2, referenceValue: 3.02, direction: "Downregulated" },
  { symbol: "CCNB1", predictedExpression: 3.24, logFoldChange: -1.19, rank: 3, referenceValue: 3.51, direction: "Downregulated" },
  { symbol: "TOP2A", predictedExpression: 3.42, logFoldChange: -0.98, rank: 4, referenceValue: null, direction: "Downregulated" },
  { symbol: "CDK1", predictedExpression: 3.68, logFoldChange: -0.83, rank: 5, referenceValue: 3.94, direction: "Downregulated" },
];

export const scatterData = [
  { gene: "CDKN1A", baseline: 5.2, predicted: 8.4, observed: 7.9, direction: "Upregulated" },
  { gene: "GADD45A", baseline: 5.4, predicted: 7.9, observed: 7.4, direction: "Upregulated" },
  { gene: "HMOX1", baseline: 5.8, predicted: 7.4, observed: 6.9, direction: "Upregulated" },
  { gene: "ATF3", baseline: 5.5, predicted: 6.8, observed: 6.5, direction: "Upregulated" },
  { gene: "JUN", baseline: 5.6, predicted: 6.5, observed: 6.2, direction: "Upregulated" },
  { gene: "MYC", baseline: 5.9, predicted: 3.1, observed: 3.5, direction: "Downregulated" },
  { gene: "MKI67", baseline: 5.3, predicted: 2.9, observed: 3.0, direction: "Downregulated" },
  { gene: "CCNB1", baseline: 5.1, predicted: 3.2, observed: 3.5, direction: "Downregulated" },
  { gene: "TOP2A", baseline: 5.0, predicted: 3.4, observed: 3.7, direction: "Downregulated" },
  { gene: "CDK1", baseline: 4.9, predicted: 3.7, observed: 3.9, direction: "Downregulated" },
  { gene: "ACTB", baseline: 7.4, predicted: 7.5, observed: 7.4, direction: "Stable" },
  { gene: "GAPDH", baseline: 7.8, predicted: 7.7, observed: 7.8, direction: "Stable" },
];

export const geneHistory = [
  { experiment: "Panobinostat response analysis", perturbation: "Panobinostat", value: 8.42, change: 2.14 },
  { experiment: "Tahoe baseline comparison", perturbation: "DMSO control", value: 5.21, change: 0.03 },
  { experiment: "Drug perturbation exploration", perturbation: "Compound panel", value: 6.74, change: 1.08 },
];
