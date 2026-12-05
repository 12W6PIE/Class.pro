# `_Prompt_MVP` - Gemini Canvas Single-Page MVP Prototype Prompt

Generated in NotebookLM from `_Report_Pain_Points`, `_Report_Trends_2025_2026`, and `_Report_MVP_Features`. Paste directly into **Gemini Web** (`gemini.google.com`) with **Canvas** mode enabled.

```markdown
Act as a Senior Full-Stack React/TypeScript & AI Systems Engineer. Build a complete, single-page, production-grade interactive React + Tailwind CSS MVP web application prototype for the "Local Educational RAG Evaluation Workbench & Demo Dashboard" designed for our OpenStax Python 300-item QA benchmark (150 Conceptual QA + 105 Syntactic QA + 45 Unanswerable Abstention Probes).

### Architectural & Stack Requirements
1. **Single-File Runnable Application**:
   - Write all components, sub-views, state management, and mock datasets within a single, modular, fully executable React 18 file using Tailwind CSS classes, Lucide React icons, and Recharts (or responsive inline SVG graphics).
   - Structure component boundaries cleanly so the code can be previewed immediately in Gemini Canvas and later refactored seamlessly into a multi-file Google Antigravity repository.
   - Implement dynamic Theme Switcher support (Academic Dark Mode / Clean Light Mode).

2. **Global Header & System Telemetry Status Bar**:
   - Display project benchmark metadata: *OpenStax Python 300-Item Benchmark (255 Answerable + 45 Abstention Probes)*.
   - Include environment verification badges: `Docker Engine v26.1.0 (--network none isolated)`, `Ollama v0.1.32 Pinned Runtime (Greedy T=0.0)`, and `SHA-256 Digest Verified`.
   - Provide a sticky Tab Navigation Bar to switch dynamically between the 4 core MVP modules.

---

### Core Module Specifications

#### **MODULE 1: RETRIEVAL STRATEGY COMPARATOR**
- **Core Focus**: Addresses evidence fragmentation (where standard chunking strips 31% of table column headers and causes up to 81% of unrecovered evidence drops) and mitigates first-stage routing collapse (-0.033 nDCG@10 drop).
- **Interactive Strategy Toggle**: Switch between 3 retrieval paradigms:
  1. *Fixed-Window Dense Search* (512-token baseline)
  2. *Structure-Aware Dense Search* (Markdown discourse breaks + Tree-sitter AST linearized S-expressions)
  3. *Hybrid BM25 + Dense + Cross-Encoder Reranking*
- **IR Metrics Dashboard**: Display Recall@5 (0.612 vs. 0.782 vs. 0.865), MRR (0.485 vs. 0.684 vs. 0.768), nDCG@10 (0.534 vs. 0.715 vs. 0.792), and Context Inflation (+4.2% Markdown, +8.6% AST, +6.1% Combined).
- **Interactive Chart**: Recharts / SVG Bar Chart visualizing metric gains across retrieval ablations (Study 1).
- **Gold Evidence Span Inspector**: Interactive span visualizer applying strict matching rules (>= 50% span coverage or >= 80% chunk containment) with real-time Header Disassociation alerts for stripped table rows or code constructs.

#### **MODULE 2: QUANTIZATION VS. CLOSED-BOOK MATRIX EXPLORER**
- **Core Focus**: Evaluates model scale (3B, 8B, 14B GGUF) across precision levels (Q4_K_M, Q5_K_M, Q8_0) against an 8B Q4_K_M closed-book baseline.
- **Interactive Selectors**: Dynamic controls for Model Parameter Scale and GGUF Bit-Precision.
- **Matrix Telemetry Table**: Display Memory Footprint (2.1 GB to 15.8 GB), Decode Speed (tok/s), Prefill Speed (tok/s), NLI Faithfulness Score, and Format Failure Spike warnings (19.4% at Q4_K_M vs. 1.6% at Q8_0).
- **Net Gain Interactive Chart**: Recharts comparative chart illustrating RAG performance versus the 8B Q4_K_M closed-book baseline (0.312 Faithfulness / 13.3% Abstention), demonstrating a net +0.430 NLI gain (0.742 RAG vs. 0.312 Closed-Book).

#### **MODULE 3: FAITHFULNESS & ABSTENTION INSPECTOR**
- **Core Focus**: Implements claim-level NLI verification and non-parametric statistical evaluation.
- **Filterable Benchmark Explorer**: Search and filter bar across 255 Answerable QA items (Conceptual vs. Syntactic) and 45 Unanswerable Abstention Probes.
- **DeBERTa NLI Claim Viewer**: Side-by-side Answerable vs. Unanswerable viewer showing color-coded claim entailment status (Green = Entailed, Yellow = Neutral, Red = Contradiction/Hallucination) verified via DeBERTa-v3-large-MNLI.
- **Refusal Inspector**: JSON refusal schema validation viewer for abstention probes.
- **Statistical Rigor Panel**: Visual metrics badges for 10,000 paired bootstrap 95% confidence intervals, Holm-Bonferroni adjusted p-values (p_adj < 0.05), and Cohen's kappa >= 0.70 human-LLM judge calibration over 100 validation items.

#### **MODULE 4: HARDWARE & REPRODUCIBILITY MONITOR**
- **Core Focus**: Tracks system hardware execution bottlenecks and automated archival workflows.
- **Hardware Target Selector**: Toggle between Windows 11 Laptop CPU (16GB RAM) and Google Colab Free T4 GPU execution environments.
- **Hardware Bottleneck Gauges**: Visual prefill vs. decode throughput split displaying CPU K-quant context prefill penalties (-10% to -17% speed drop due to block unpacking) versus GPU parallel execution.
- **Archival Pipeline Action**: Simulated One-Click Zenodo Exporter bundling MLflow v2.12.1 traces and Langfuse logs into a DataCite DOI bundle.

---

### Data Schema & UX Requirements
- Pre-populate all components with realistic, high-fidelity mock benchmark data clearly marked with a top banner badge reading: `"SIMULATED BENCHMARK PREVIEW DATA"`.
- Include realistic Python code snippets from OpenStax, character-level gold evidence spans, claim-level DeBERTa entailment outputs, and system telemetry metrics.
- Maintain an academic, high-density layout with crisp borders, tabular alignment, clear badges, and reactive UI state management across all toggles and tabs.
- Output the complete, self-contained, fully runnable React code block ready for copy-pasting directly into Gemini Canvas.
```