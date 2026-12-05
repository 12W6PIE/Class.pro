import type { BenchmarkMeta } from '../types/benchmark';

export const BENCHMARK_META: BenchmarkMeta = {
  datasetName: 'OpenStax Introduction to Python Programming (300-Item QA)',
  splitSummary: '150 Conceptual QA + 105 Syntactic QA + 45 Abstention Probes',
  dockerEnv: 'Docker Engine v26.1.0 (--network none isolated)',
  runtimeEnv: 'Ollama v0.1.32 Pinned Runtime (Greedy T=0.0)',
  sha256: 'sha256:9f84c2d17e04b3a6...8e41c7a9 (Verified)',
};