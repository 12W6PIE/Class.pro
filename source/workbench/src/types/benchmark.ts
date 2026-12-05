export type TabId = 'retrieval' | 'quantization' | 'faithfulness' | 'hardware';

export type StrategyId = 'fixed' | 'structure' | 'hybrid';

export type ScaleOption = '3B' | '8B' | '14B';

export type QuantOption = 'Q4_K_M' | 'Q5_K_M' | 'Q8_0';

export type CategoryFilter = 'ALL' | 'CONCEPTUAL' | 'SYNTACTIC' | 'ABSTENTION' | 'ANSWERABLE';

export type HardwareId = 'windows_cpu' | 'colab_t4';

export type ZenodoExportState = 'IDLE' | 'BUNDLING' | 'DONE';

export type ClaimLabel = 'ENTAILED' | 'NEUTRAL' | 'CONTRADICTION';

export interface ThemeClasses {
  bg: string;
  surface: string;
  surfaceSubtle: string;
  textMuted: string;
  textSecondary: string;
  border: string;
  codeBlock: string;
  chartGrid: string;
  chartAxis: string;
}

export interface BenchmarkMeta {
  datasetName: string;
  splitSummary: string;
  dockerEnv: string;
  runtimeEnv: string;
  sha256: string;
}

export interface RetrievalMetrics {
  recall5: number;
  mrr: number;
  ndcg10: number;
  contextInflation: string;
  headerStripRate: string;
  evidenceDropShare: string;
}

export interface ChunkPreview {
  status: string;
  alert: string;
  rawChunk: string;
  goldSpan: string;
  spanCoverage: number;
  chunkContainment: number;
  passesStrictMatch: boolean;
}

export interface RetrievalStrategy {
  id: StrategyId;
  name: string;
  subtitle: string;
  badge: string;
  metrics: RetrievalMetrics;
  description: string;
  chunkPreview: ChunkPreview;
}

export interface RetrievalChartPoint {
  metric: string;
  'Fixed-Window (512t)': number;
  'Structure-Aware (MD+AST)': number;
  'Hybrid + Reranker': number;
}

export interface QuantizationRow {
  id: string;
  scale: ScaleOption;
  quant: QuantOption;
  mode: string;
  vramGb: number;
  decodeTokSec: number;
  prefillTokSec: number;
  nliFaithfulness: number;
  abstentionAcc: number;
  formatFailurePct: number;
  netGain: number;
  isBaseline?: boolean;
}

export interface BenchmarkClaim {
  id: string;
  text: string;
  label: ClaimLabel;
  prob: number;
  sourceModel: string;
}

export interface BenchmarkItem {
  id: string;
  category: string;
  chapter: string;
  question: string;
  goldEvidence: string;
  ragResponse: string;
  closedBookHallucination: string;
  claims: BenchmarkClaim[];
  isAbstention: boolean;
}

export interface ThroughputStage {
  stage: string;
  latencyMs: number;
  throughput: string;
}

export interface HardwareProfile {
  id: HardwareId;
  label: string;
  shortLabel: string;
  vramOrRam: string;
  backend: string;
  prefillPenalty: string;
  prefillThroughput: number;
  decodeThroughput: number;
  ttftMs: number;
  bottleneckNote: string;
  throughputBreakdown: ThroughputStage[];
}