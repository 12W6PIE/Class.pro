# NotebookLM Strategic Analysis, MVP Meta-Prompt, and Visual Artifact Prompts

Workflow based on the `24.11.2026` session for the project **Quantization Versus Retrieval Precision in Local Educational RAG**.

---

## Step 1 - `_Report_Pain_Points` (Failure Modes & User Pain Points)

**NotebookLM Action:** Select all relevant research and project sources (uncheck duplicates and out-of-scope 29B model card if desired), run Prompt 1, click **Save to note**, convert it to a source, and rename it to `_Report_Pain_Points`.

```text
Using only the selected sources, analyze and synthesize the core engineering pain points, methodological bottlenecks, and failure modes of deploying local Retrieval-Augmented Generation (RAG) assistants for computer science and Python textbook question answering under consumer hardware constraints (CPU-only laptop + free cloud T4 GPU).

Organize findings into:
1. Retrieval and chunking failure modes (e.g., evidence fragmentation, code block splitting, hybrid fusion tax).
2. Generation and quantization failure modes (e.g., 4-bit GGUF faithfulness drop, hallucinations, failure to abstain on unanswerable queries).
3. Evaluation and contamination flaws (e.g., parametric memorization of open textbooks, uncalibrated LLM-as-a-judge bias).
4. Reproducibility and hardware bottlenecks.

Cite the exact imported sources for every claim and flag any area where evidence is missing.
```

---

## Step 2 - `_Report_Trends_2025_2026` (SOTA Trends Alignment)

**NotebookLM Action:** Keep the same chat open, select `_Report_Pain_Points` plus your 2025-2026 empirical papers, run Prompt 2, save the response as a note/source, and rename it to `_Report_Trends_2025_2026`.

```text
Using `_Report_Pain_Points` and the 2025-2026 empirical studies in the selected sources, synthesize how current SOTA trends address each identified pain point.

Focus specifically on:
1. Structure-aware chunking, structure-completed evidence units, and denoising-first hybrid retrieval vs. naive fixed-window RAG.
2. GGUF quantization trade-offs (Q4_K_M, Q5_K_M, Q8_0 across 3B-14B open-weight models) on commodity CPU and consumer GPU hardware.
3. Claim-level NLI verification (DeBERTa-v3-MNLI), human-calibrated judging (Cohen's kappa >= 0.70), and closed-book contamination controls.

Provide a structured mapping table: Pain Point | 2025-2026 SOTA Solution | Supporting Source | Trade-off or Limitation.
```

---

## Step 3 - `_Report_MVP_Features` (Reset Chat -> Full Features -> Simplified MVP)

**NotebookLM Action:**
1. Open the chat menu (**3 dots -> Delete chat history**) to reset context.
2. Uncheck all raw articles and select **only** `_Report_Pain_Points`, `_Report_Trends_2025_2026`, and your project blueprint source.
3. Run **Prompt 3A**, then immediately run **Prompt 3B** as a follow-up in the same chat.
4. Save the output of Prompt 3B as a note/source and rename it to `_Report_MVP_Features`.

### Prompt 3A - Full Feature Outline

```text
Using only the selected report sources, outline the key functional modules and interactive features for a reproducible local Educational RAG Evaluation Workbench & Demo Dashboard that directly resolves the identified pain points for our OpenStax Python 300-item benchmark (255 answerable + 45 unanswerable).
```

### Prompt 3B - Simplify to Viable MVP (Follow-Up)

```text
Simplify the feature list above into a strict Minimum Viable Product (MVP) that can be prototyped as a single-page web dashboard first and then expanded into a clean multi-file application in Google Antigravity.

Keep only the 4 to 5 highest-impact MVP modules:
1. Retrieval Strategy Comparator (Fixed Dense vs. Structure-Aware Dense vs. Hybrid BM25 + Dense + Reranking).
2. Quantization vs. Closed-Book Matrix Explorer (3B/8B/14B across Q4_K_M, Q5_K_M, Q8_0 vs. Closed-Book delta).
3. Faithfulness & Abstention Inspector (answerable gold evidence spans vs. unanswerable abstention probes + NLI entailment view).
4. Hardware & Reproducibility Monitor (Windows 11 CPU vs. Colab T4 latency/memory budget, pinned Ollama digests, Docker --network none status).

Output concise specifications, inputs, outputs, and acceptance criteria for each MVP module.
```

---

## Step 4 - `_Prompt_MVP` (Meta-Prompt for Gemini Web Canvas)

**NotebookLM Action:** Keep **only** `_Report_Pain_Points`, `_Report_Trends_2025_2026`, and `_Report_MVP_Features` selected. Run Prompt 4, save the output as `_Prompt_MVP`, then paste the generated prompt into **Gemini Web** with **Canvas** mode enabled to build the interactive SPA prototype.

```text
Act as a Principal Prompt Engineer. Based strictly on `_Report_MVP_Features` and the selected reports, write a single, self-contained, ready-to-paste prompt for Gemini Web (Canvas mode) to generate a complete, single-page React + Tailwind CSS interactive MVP web application for our "Local Educational RAG Evaluation Workbench" (OpenStax Python 300-item QA benchmark).

The generated prompt must instruct Gemini Canvas to:
1. Act as a Senior Full-Stack React/TypeScript & AI Systems Engineer.
2. Build a single-page interactive prototype with clean academic dark/light UI, interactive tabs for the 4 MVP modules, filterable experiment tables, interactive SVG/Recharts charts comparing Retrieval Ablation (Study 1) and Quantization vs. Closed-Book Net Gain (Study 2), and a side-by-side Answerable vs. Unanswerable Abstention Inspector with realistic mock benchmark data clearly labeled as simulated preview data.
3. Keep all code cleanly structured in a single runnable React file so it can be previewed in Gemini Canvas and later refactored into a multi-file repository in Google Antigravity.

Output only the final prompt text ready to copy into Gemini Canvas.
```

---

## Step 5 - Interactive HTML Website Directly in NotebookLM Chat

**NotebookLM Action:** Open a fresh chat or stay in NotebookLM with your key sources selected, paste this compact prompt, wait for the HTML site to generate, preview it, and download the `.html` file into `_Deliverables/NotebookLM/`.

```text
Generate a clean, interactive single-file HTML website presenting my AI Engineering research project: "Quantization Versus Retrieval Precision in Local Educational RAG" (OpenStax Python textbook, 300-item QA benchmark with 255 answerable and 45 unanswerable probes).

Include:
1. Executive overview of the research problem, hypotheses, and consumer hardware setup (Windows 11 CPU + Google Colab Free T4).
2. Interactive tabs and sliders allowing visitors to inspect Study 1 (Fixed vs. Structure-Aware vs. Hybrid Reranked retrieval) and Study 2 (3B/8B/14B GGUF Q4_K_M, Q5_K_M, Q8_0 vs. Closed-Book baseline).
3. Evaluation & reproducibility panel (Recall@k, MRR, nDCG, DeBERTa-v3-MNLI, Cohen's kappa >= 0.70, paired bootstrap 95% CI, Docker --network none, MLflow, Langfuse, Zenodo DOI).
4. Grounded citations section referencing the imported literature on evidence fragmentation, document structure, hybrid fusion tax, and GGUF quantization.

Use a modern, crisp academic layout with responsive CSS and self-contained vanilla JavaScript.
```

---

## Step 6 - Technical Architecture Diagram in NotebookLM Chat

**NotebookLM Action:** Run this prompt in NotebookLM chat to generate a high-clarity visual diagram for your final report, then save the image into `_Deliverables/NotebookLM/`.

```text
Generate a clean, high-resolution horizontal technical architecture diagram (2D academic vector style, white background, readable English labels) of our Local Educational RAG Evaluation Pipeline based on the selected sources.

Show four connected stages from left to right:
1. Input & Indexing (Windows 11 Laptop CPU): CC BY 4.0 OpenStax Python Textbook -> Markdown/AST Structure-Aware Chunking -> Hybrid BM25 + Dense Index + Cross-Encoder Reranker.
2. Isolated Inference (Docker --network none + Ollama on CPU / Colab Free T4): 3B/8B/14B GGUF models (Q4_K_M, Q5_K_M, Q8_0) running both Open-Book RAG and Closed-Book Baselines on the 300-item QA benchmark (255 answerable + 45 unanswerable).
3. Verification & Statistics: Recall@k / MRR / nDCG + DeBERTa-v3-MNLI Claim Entailment + Human-Calibrated Judge (Cohen's kappa >= 0.70) + Paired Bootstrap 95% CI & Holm-Bonferroni.
4. Observability & Archiving: MLflow + Langfuse + GitHub Release -> Zenodo DataCite DOI.
```