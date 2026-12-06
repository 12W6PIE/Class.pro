# Task T1 - Implementation Plan: Modular Local Educational RAG Evaluation Workbench

- **Task ID:** `T1`
- **Project:** Quantization Versus Retrieval Precision in Local Educational RAG (`Class.pro`)
- **Target Directory:** `source/workbench/`
- **Date:** 2026-12-05

## 1. Objective
Refactor the single-file 1,770-line React/TypeScript MVP prototype generated in Gemini Web Canvas into a maintainable, strongly typed, multi-file React 18 + TypeScript + Vite + Tailwind CSS application inside `Class.pro/source/workbench/`.

## 2. Architectural Decomposition
- **Build and Tooling Layer:**
  - `package.json` - React 18, React DOM, Lucide React, Recharts, Vite 6, TypeScript 5, Tailwind CSS 3, PostCSS, Autoprefixer.
  - `vite.config.ts`, `tsconfig.json`, `tailwind.config.js`, `postcss.config.js`, `index.html`.
- **Type System (`src/types/benchmark.ts`):**
  - Strict union types for tabs, retrieval strategies, model scales, GGUF quantization levels, probe filters, hardware profiles, NLI claim labels, and theme styling classes.
- **Data Modules (`src/data/`):**
  - `meta.ts` - benchmark metadata and reproducibility badges.
  - `retrieval.ts` - Study 1 retrieval ablation metrics, chart dataset, and gold-span chunk previews.
  - `quantization.ts` - Study 2 10-configuration quantization vs. closed-book matrix.
  - `benchmarkItems.ts` - Study 3 conceptual, syntactic, and abstention probes with atomic NLI claims.
  - `hardware.ts` - Study 4 consumer laptop CPU vs. Google Colab Free T4 GPU telemetry, aligned with actual student hardware (`Lenovo IdeaPad Slim 3 15ABR8`, `AMD Ryzen 7 5825U`, 16 GB RAM, 16 threads).
- **UI Components and 4 Core Modules (`src/components/`, `src/modules/`):**
  - `HeaderBar.tsx` - simulated data disclaimer, environment verification badges, Dark/Light theme switcher, and sticky module navigation.
  - `RetrievalComparator.tsx` - Module 1: retrieval strategy toggle, KPI strip, Recharts bar chart, and Gold Evidence Span Inspector.
  - `QuantizationExplorer.tsx` - Module 2: scale and bit-precision selectors, comparative chart, and clickable 10-row telemetry matrix.
  - `FaithfulnessInspector.tsx` - Module 3: statistical rigor summary, category/text filters, RAG vs. closed-book comparison, JSON refusal schema viewer, and DeBERTa-v3-large-MNLI claim breakdown.
  - `HardwareMonitor.tsx` - Module 4: CPU vs. T4 GPU throughput bars, pipeline stage latency attribution, and simulated Zenodo DataCite DOI bundler.

## 3. Version Control and Hygiene Plan
- Update root `.gitignore` to exclude `node_modules/` and `*.local` alongside existing `dist/` exclusion.
- Keep source code free of stray comments and avoid committing build outputs.
- Update root `README.md` repository structure to document `source/workbench/`.

## 4. Verification Criteria
1. `npm install` completes with `0` security vulnerabilities.
2. `tsc --noEmit` passes with `0` TypeScript errors under strict mode.
3. `vite build` produces a clean production bundle (`exit code 0`).
4. Live browser QA confirms all 4 modules, charts, filters, theme toggle, hardware specs, and responsive layout render with `0` console or runtime errors.