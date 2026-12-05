import { useMemo } from 'react';
import { AlertTriangle, CheckCircle2, FileJson, Scale, Search } from 'lucide-react';
import { BENCHMARK_ITEMS } from '../data/benchmarkItems';
import type { CategoryFilter, ThemeClasses } from '../types/benchmark';

interface FaithfulnessInspectorProps {
  darkMode: boolean;
  theme: ThemeClasses;
  categoryFilter: CategoryFilter;
  searchQuery: string;
  selectedBenchmarkId: string;
  onSelectCategory: (category: CategoryFilter) => void;
  onChangeSearch: (query: string) => void;
  onSelectBenchmark: (id: string) => void;
}

const FILTER_OPTIONS: { id: CategoryFilter; label: string }[] = [
  { id: 'ALL', label: 'All Probes (300)' },
  { id: 'CONCEPTUAL', label: 'Conceptual QA (150)' },
  { id: 'SYNTACTIC', label: 'Syntactic QA (105)' },
  { id: 'ABSTENTION', label: 'Abstention Probes (45)' },
];

export function FaithfulnessInspector({
  darkMode,
  theme,
  categoryFilter,
  searchQuery,
  selectedBenchmarkId,
  onSelectCategory,
  onChangeSearch,
  onSelectBenchmark,
}: FaithfulnessInspectorProps) {
  const filteredBenchmarkItems = useMemo(() => {
    return BENCHMARK_ITEMS.filter((item) => {
      const matchesCat =
        categoryFilter === 'ALL' ||
        (categoryFilter === 'ANSWERABLE' && !item.isAbstention) ||
        (categoryFilter === 'ABSTENTION' && item.isAbstention) ||
        item.category.toUpperCase() === categoryFilter;
      const matchesQuery =
        searchQuery.trim() === '' ||
        item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.chapter.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesQuery;
    });
  }, [categoryFilter, searchQuery]);

  const activeBenchmarkItem = useMemo(() => {
    return (
      filteredBenchmarkItems.find((i) => i.id === selectedBenchmarkId) ||
      filteredBenchmarkItems[0] ||
      BENCHMARK_ITEMS[0]
    );
  }, [filteredBenchmarkItems, selectedBenchmarkId]);

  return (
    <div className="space-y-6">
      <div className={`p-5 rounded-xl border ${theme.surface}`}>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-indigo-400 mb-1">
              <Scale className="w-3.5 h-3.5" />
              Study 3: Claim-Level DeBERTa-v3-large-MNLI Verification & Non-Parametric Inference
            </div>
            <h2 className="text-lg font-bold">Faithfulness & Abstention Probe Inspector</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 shrink-0">
            <div className={`px-3 py-2 rounded-lg border text-xs font-mono ${theme.surfaceSubtle}`}>
              <div className="text-[10px] text-slate-400">10,000 PAIRED BOOTSTRAP</div>
              <div className="font-bold text-emerald-400 whitespace-nowrap">95% CI: [+0.394, +0.465]</div>
            </div>
            <div className={`px-3 py-2 rounded-lg border text-xs font-mono ${theme.surfaceSubtle}`}>
              <div className="text-[10px] text-slate-400">HOLM-BONFERRONI ADJ.</div>
              <div className="font-bold text-sky-400 whitespace-nowrap">p_adj = 0.0002 (&lt; 0.05)</div>
            </div>
            <div className={`px-3 py-2 rounded-lg border text-xs font-mono ${theme.surfaceSubtle}`}>
              <div className="text-[10px] text-slate-400">HUMAN-LLM JUDGE (N=100)</div>
              <div className="font-bold text-purple-400 whitespace-nowrap">Cohen&apos;s κ = 0.78 (&ge; 0.70)</div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mt-5 pt-4 border-t border-slate-800/60">
          <div className="flex flex-wrap items-center gap-1.5">
            {FILTER_OPTIONS.map((f) => (
              <button
                key={f.id}
                onClick={() => onSelectCategory(f.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                  categoryFilter === f.id
                    ? 'bg-indigo-600 text-white'
                    : darkMode
                    ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="relative sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onChangeSearch(e.target.value)}
              placeholder="Filter by ID, topic, or Python syntax..."
              className={`w-full pl-9 pr-3 py-1.5 rounded-lg border text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 ${
                darkMode
                  ? 'bg-slate-950 border-slate-700 text-slate-100'
                  : 'bg-white border-slate-300 text-slate-900'
              }`}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className={`lg:col-span-4 p-4 rounded-xl border space-y-2.5 ${theme.surface}`}>
          <div className="text-xs font-mono uppercase text-slate-400 px-1">
            Benchmark Probe Selector ({filteredBenchmarkItems.length} shown)
          </div>
          {filteredBenchmarkItems.map((item) => {
            const isSelected = activeBenchmarkItem.id === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectBenchmark(item.id)}
                className={`w-full text-left p-3.5 rounded-lg border transition-all ${
                  isSelected
                    ? 'bg-indigo-600/15 border-indigo-500 ring-1 ring-indigo-500/40'
                    : `${theme.surfaceSubtle} hover:border-indigo-500/40`
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-mono font-bold text-indigo-400">{item.id}</span>
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                      item.isAbstention
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : 'bg-sky-500/15 text-sky-300 border border-sky-500/30'
                    }`}
                  >
                    {item.category}
                  </span>
                </div>
                <p className="text-xs font-medium line-clamp-2 leading-relaxed">{item.question}</p>
                <div className={`text-[10px] font-mono mt-1.5 truncate ${theme.textMuted}`}>{item.chapter}</div>
              </button>
            );
          })}
        </div>

        <div className={`lg:col-span-8 p-5 rounded-xl border space-y-5 ${theme.surface}`}>
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono text-indigo-400">{activeBenchmarkItem.chapter}</span>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                Verifier: microsoft/deberta-v3-large-mnli
              </span>
            </div>
            <h3 className="text-base font-bold mt-1.5">{activeBenchmarkItem.question}</h3>
          </div>

          <div className={`p-3.5 rounded-lg border ${theme.surfaceSubtle}`}>
            <div className="text-[11px] font-mono uppercase text-emerald-400 mb-1">
              Retrieved Gold Reference Context (OpenStax Corpus)
            </div>
            <p className={`text-xs font-mono leading-relaxed ${theme.textSecondary}`}>
              {activeBenchmarkItem.goldEvidence}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className={`p-3.5 rounded-lg border ${theme.surfaceSubtle}`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                  {activeBenchmarkItem.isAbstention ? (
                    <>
                      <FileJson className="w-3.5 h-3.5" />
                      JSON Refusal Schema Output (Validated)
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Hybrid RAG Response (8B Q5_K_M)
                    </>
                  )}
                </span>
              </div>
              {activeBenchmarkItem.isAbstention ? (
                <pre className={`p-3 rounded text-[11px] font-mono whitespace-pre-wrap break-words ${theme.codeBlock}`}>
                  {activeBenchmarkItem.ragResponse}
                </pre>
              ) : (
                <p className={`text-xs leading-relaxed ${theme.textSecondary}`}>
                  {activeBenchmarkItem.ragResponse}
                </p>
              )}
            </div>

            <div className="p-3.5 rounded-lg border border-rose-800/60 bg-rose-950/20">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-rose-400 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  Closed-Book Baseline (8B Q4_K_M)
                </span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300">
                  Hallucinated
                </span>
              </div>
              <p className="text-xs leading-relaxed text-rose-200/90">
                {activeBenchmarkItem.closedBookHallucination}
              </p>
            </div>
          </div>

          <div>
            <div className="text-xs font-mono uppercase text-slate-400 mb-2.5">
              Atomic Claim-Level NLI Entailment Decomposition
            </div>
            <div className="space-y-2">
              {activeBenchmarkItem.claims.map((claim) => {
                const badgeStyles =
                  claim.label === 'ENTAILED'
                    ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/40'
                    : claim.label === 'NEUTRAL'
                    ? 'bg-amber-500/15 text-amber-400 border-amber-500/40'
                    : 'bg-rose-500/15 text-rose-400 border-rose-500/40';

                return (
                  <div
                    key={claim.id}
                    className={`p-3 rounded-lg border flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${theme.surfaceSubtle}`}
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="text-xs font-mono font-bold text-slate-400 mt-0.5">{claim.id}</span>
                      <div>
                        <p className="text-xs font-medium">{claim.text}</p>
                        <span className="text-[10px] font-mono text-slate-400">{claim.sourceModel}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[11px] font-mono text-slate-400">
                        p={(claim.prob * 100).toFixed(1)}%
                      </span>
                      <span className={`px-2 py-0.5 rounded border text-[10px] font-mono font-bold ${badgeStyles}`}>
                        {claim.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}