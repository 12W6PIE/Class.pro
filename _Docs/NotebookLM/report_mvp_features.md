# Educational RAG Evaluation Workbench - MVP Specification (`_Report_MVP_Features`)

Minimum Viable Product specification generated in NotebookLM from `_Report_Pain_Points`, `_Report_Trends_2025_2026`, and the project blueprint for the **OpenStax Python 300-item QA benchmark** (150 Conceptual QA + 105 Syntactic QA + 45 Abstention Probes).

```text
+----------------------------------------------------------------------------------------------------+
|                         EDUCATIONAL RAG EVALUATION WORKBENCH (MVP DASHBOARD)                       |
+------------------------------------+------------------------------------+--------------------------+
| MODULE 1: RETRIEVAL COMPARATOR     | MODULE 2: QUANTIZATION EXPLORER    | MODULE 3: FAITHFULNESS   |
| - Fixed vs. Structure vs. Hybrid   | - 3B/8B/14B across Q4/Q5/Q8        | - 255 QA + 45 Refusal    |
| - Recall@5, MRR & nDCG@10          | - RAG vs. Closed-Book Baseline     | - DeBERTa Claim NLI      |
+------------------------------------+------------------------------------+--------------------------+
| MODULE 4: REPRODUCIBILITY MONITOR  | BENCHMARK EVALUATION PROTOCOL      | HARDWARE TARGETS         |
| - Windows 11 CPU vs. Colab T4 GPU  | - Gold Span Match Coverage         | - Local Laptop (16GB RAM)|
| - Docker (--network none) & Ollama | - Paired Bootstrap & Holm-Bonferroni| - Colab Free T4 (16GB)  |
+------------------------------------+------------------------------------+--------------------------+
```

## Module 1: Retrieval Strategy Comparator
- **Architectural Role:** Addresses evidence fragmentation (where standard token slicing strips 31% of table cells of headers and causes up to 81% of unrecovered evidence drops) and mitigates first-stage routing collapse (-0.033 nDCG@10).
- **Specifications & Parameters:** Compares Fixed-Window Dense Search (512-token baseline), Structure-Aware Dense Search (Markdown discourse breaks + Tree-sitter AST linearized S-expressions), and Hybrid BM25 + Dense + Cross-Encoder Reranking; monitors context token inflation overhead (+4.2% Markdown, +8.6% AST, +6.1% combined AST+Markdown).
- **Inputs & Data Schema:** OpenStax *Introduction to Python Programming* corpus; 255 answerable QA items (150 conceptual + 105 syntactic) with character-level gold evidence spans; toggles for chunking mode and reranker.
- **Outputs & UI Components:** Gold Evidence Span Overlay (>= 50% target span coverage or >= 80% chunk containment); Comparative IR Metrics Table (Recall@5: 0.612 vs. 0.782 vs. 0.865; MRR: 0.485 vs. 0.684 vs. 0.768; nDCG@10: 0.534 vs. 0.715 vs. 0.792); Header Disassociation Alert.
- **Acceptance Criteria:** Achieves nDCG@10 >= 0.790 under Hybrid BM25 + Dense + Cross-Encoder; zero stripped column headers across tabular chunk outputs.

## Module 2: Quantization vs. Closed-Book Matrix Explorer
- **Architectural Role:** Evaluates generator capability across model scales and GGUF precision levels against a closed-book baseline, exposing non-monotonic format failure rates that break structured abstention outputs.
- **Specifications & Parameters:** Supports 3B, 8B, and 14B open-weight GGUF models across Q4_K_M, Q5_K_M, and Q8_0 served via Ollama; tracks RAM/VRAM footprints (2.1 GB to 15.8 GB) and prefill vs. decode throughput against an 8B Q4_K_M closed-book no-retrieval baseline.
- **Inputs & Data Schema:** Selectors for Model Scale (3B, 8B, 14B) and GGUF Precision (Q4_K_M, Q5_K_M, Q8_0); telemetry streams for tok/s and RAM/VRAM allocation.
- **Outputs & UI Components:** Performance Matrix Table (Decode Throughput, NLI Faithfulness, Abstention Accuracy); Closed-Book Delta Visualizer (contrasting RAG vs. 0.312 faithfulness / 13.3% abstention closed-book baseline); Format Failure Spike Indicator (19.4% failure at Q4_K_M vs. 1.6% at Q8_0).
- **Acceptance Criteria:** Demonstrates minimum +0.430 NLI faithfulness gain over closed-book baseline with RAG; accurately renders decode speedups (+20% to +64% on 4-bit vs. 8-bit) alongside memory footprints.

## Module 3: Faithfulness & Abstention Inspector
- **Architectural Role:** Implements claim-level NLI verification and non-parametric statistical testing over answerable queries and unanswerable abstention probes.
- **Specifications & Parameters:** Claim verification via DeBERTa-v3-large-MNLI (Entailment, Neutral, Contradiction); refusal compliance scoring over 45 unanswerable probes; paired bootstrap resampling (10,000 resamples, 95% CIs) and Holm-Bonferroni corrections (p_adj < 0.05).
- **Inputs & Data Schema:** Generated response text, retrieved context passages, benchmark query IDs, and 100-item human-calibrated validation subset targeting Cohen's kappa >= 0.70.
- **Outputs & UI Components:** Color-Coded Claim NLI Viewer (Green = Entailed, Yellow = Neutral, Red = Contradiction); Probe Refusal Badge; Inter-Annotator Calibration Scatter; Hypothesis Testing Panel.
- **Acceptance Criteria:** Evaluates claim entailment via DeBERTa-v3-large-MNLI across all benchmark generations; maintains LLM judge alignment meeting Cohen's kappa >= 0.70.

## Module 4: Hardware & Reproducibility Monitor
- **Architectural Role:** Enforces execution environment isolation, tracks hardware bottlenecks, and automates telemetry logging across CPU and GPU platforms.
- **Specifications & Parameters:** Docker Engine isolation under `--network none`; pinned Ollama runtime serving immutable SHA-256 model hashes at greedy decoding (T = 0.0); CPU K-quant prefill penalty tracking (-10% to -17%) vs. Colab T4 GPU execution; MLflow and Langfuse tracing connected to Zenodo DataCite DOI export.
- **Inputs & Data Schema:** Hardware target toggle (Windows 11 CPU vs. Colab Free T4 GPU); telemetry streams for RAM/VRAM usage, prefill latency, TPOT, and SHA-256 digests.
- **Outputs & UI Components:** Reproducibility Status Badge; Hardware Bottleneck Gauge; One-Click Zenodo Exporter.
- **Acceptance Criteria:** Enforces `--network none` and SHA-256 digest verification prior to benchmark execution; generates export bundles compliant with Zenodo DataCite DOI archiving.

## MVP Implementation Summary Matrix

| MVP Module | Core Technical Focus | Primary Metric / Output | Target Acceptance Threshold |
| :--- | :--- | :--- | :--- |
| **1. Retrieval Strategy** | Structure-Aware Hybrid Search | Recall@5, MRR, nDCG@10 | nDCG@10 >= 0.790 |
| **2. Quantization Matrix** | GGUF Scale vs. Closed-Book | Decode tok/s, NLI Faithfulness | +0.430 Faithfulness over Closed-Book |
| **3. Faithfulness & Abstention** | Claim NLI & Refusal Probes | Entailment Ratio, Refusal % | Cohen's kappa >= 0.70, p_adj < 0.05 |
| **4. Reproducibility** | Isolation & Hardware Telemetry | Docker `--network none`, SHA-256 | Immutable hashes, Zenodo DOI |