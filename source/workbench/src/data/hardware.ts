import type { HardwareId, HardwareProfile } from '../types/benchmark';

export const HARDWARE_PROFILES: Record<HardwareId, HardwareProfile> = {
  windows_cpu: {
    id: 'windows_cpu',
    label: 'Windows 11 Laptop CPU (Lenovo IdeaPad Slim 3, AMD Ryzen 7 5825U, 16 GB RAM)',
    shortLabel: 'Windows 11 Laptop CPU',
    vramOrRam: '16.0 GB System RAM (13.8 GB Usable) + 2 GB AMD Radeon iGPU',
    backend: 'llama.cpp AVX2 / OpenMP (16 Threads, --network none)',
    prefillPenalty: '-14.8% K-Quant Block Unpacking Penalty',
    prefillThroughput: 84.2,
    decodeThroughput: 14.6,
    ttftMs: 1480,
    bottleneckNote:
      'K-quant super-block dequantization (Q4_K_M / Q5_K_M) incurs a -10% to -17% prefill throughput penalty on AVX2 CPU registers due to scalar scale/min unpacking across 1,024-token retrieved contexts.',
    throughputBreakdown: [
      { stage: 'Embedding (bge-base)', latencyMs: 68, throughput: '1,420 tok/s' },
      { stage: 'BM25 + RRF Fusion', latencyMs: 14, throughput: '71,400 docs/s' },
      { stage: 'Cross-Encoder Rerank (Top-25)', latencyMs: 410, throughput: '61 pairs/s' },
      { stage: 'LLM Context Prefill (1,120t)', latencyMs: 1480, throughput: '84.2 tok/s (-14.8%)' },
      { stage: 'LLM Greedy Decode (160t)', latencyMs: 10958, throughput: '14.6 tok/s' },
    ],
  },
  colab_t4: {
    id: 'colab_t4',
    label: 'Google Colab Free Tier GPU (NVIDIA Tesla T4, 16 GB GDDR6)',
    shortLabel: 'Colab Free T4 GPU',
    vramOrRam: '15.0 GB GDDR6 VRAM (CUDA 12.2, Turing Tensor Cores)',
    backend: 'Ollama v0.1.32 CUDA cuBLAS (35/35 Layers Offloaded)',
    prefillPenalty: '+0.0% Parallel Tensor Core Dequantization',
    prefillThroughput: 612.8,
    decodeThroughput: 42.4,
    ttftMs: 215,
    bottleneckNote:
      'Turing Tensor Cores fuse K-quant dequantization directly inside cuBLAS GEMM kernels, eliminating CPU unpacking penalties and achieving a 7.3x prefill speedup.',
    throughputBreakdown: [
      { stage: 'Embedding (bge-base FP16)', latencyMs: 12, throughput: '8,500 tok/s' },
      { stage: 'BM25 + RRF Fusion', latencyMs: 11, throughput: '90,900 docs/s' },
      { stage: 'Cross-Encoder Rerank (Top-25)', latencyMs: 54, throughput: '462 pairs/s' },
      { stage: 'LLM Context Prefill (1,120t)', latencyMs: 215, throughput: '612.8 tok/s (Optimal)' },
      { stage: 'LLM Greedy Decode (160t)', latencyMs: 3773, throughput: '42.4 tok/s' },
    ],
  },
};