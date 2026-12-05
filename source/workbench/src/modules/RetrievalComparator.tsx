import {
  CheckCircle2,
  Code2,
  GitBranch,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { RETRIEVAL_CHART_DATA, RETRIEVAL_STRATEGIES } from '../data/retrieval';
import type { StrategyId, ThemeClasses } from '../types/benchmark';

interface RetrievalComparatorProps {
  darkMode: boolean;
  theme: ThemeClasses;
  selectedStrategy: StrategyId;
  onSelectStrategy: (strategy: StrategyId) => void;
}

export function RetrievalComparator({
  darkMode,
  theme,
  selectedStrategy,
  onSelectStrategy,
}: RetrievalComparatorProps) {
  const currentStrategy = RETRIEVAL_STRATEGIES[selectedStrategy];

  return (
    <div className="space-y-6">
      <div className={`p-5 rounded-xl border ${theme.surface}`}>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-indigo-400 mb-1">
              <GitBranch className="w-3.5 h-3.5" />
              Study 1: Evidence Fragmentation & First-Stage Routing Collapse
            </div>
            <h2 className="text-lg font-bold">Retrieval Strategy Comparator & Gold Evidence Span Inspector</h2>
            <p className={`text-xs sm:text-sm mt-1 max-w-3xl ${theme.textMuted}`}>
              Standard 512-token fixed windowing strips <strong className="text-rose-400">31.4%</strong> of Markdown table
              column headers and drives <strong className="text-rose-400">81.2%</strong> of unrecovered evidence drops,
              while dense-only retrieval suffers a <strong className="text-amber-400">-0.033 nDCG@10</strong> routing
              collapse on exact Python syntax tokens.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {Object.values(RETRIEVAL_STRATEGIES).map((strat) => {
              const active = selectedStrategy === strat.id;
              return (
                <button
                  key={strat.id}
                  onClick={() => onSelectStrategy(strat.id)}
                  className={`p-3 rounded-lg border text-left transition-all ${
                    active
                      ? 'bg-indigo-600/15 border-indigo-500 ring-1 ring-indigo-500/40'
                      : `${theme.surfaceSubtle} hover:border-indigo-500/50`
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-bold leading-snug">{strat.name}</span>
                  </div>
                  <span
                    className={`inline-block mt-1 text-[10px] font-mono px-1.5 py-0.5 rounded ${
                      active
                        ? 'bg-indigo-500 text-white'
                        : darkMode
                        ? 'bg-slate-800 text-slate-400'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {strat.badge}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-5 pt-5 border-t border-slate-800/60">
          <div className={`p-3 rounded-lg border ${theme.surfaceSubtle}`}>
            <div className={`text-[11px] font-mono ${theme.textMuted}`}>RECALL@5</div>
            <div className="text-xl font-bold font-mono mt-1 text-indigo-400">
              {currentStrategy.metrics.recall5.toFixed(3)}
            </div>
            <div className="text-[11px] text-emerald-400 font-mono mt-0.5">
              {selectedStrategy === 'fixed'
                ? 'Baseline (0.612)'
                : `+${(currentStrategy.metrics.recall5 - 0.612).toFixed(3)} vs Base`}
            </div>
          </div>

          <div className={`p-3 rounded-lg border ${theme.surfaceSubtle}`}>
            <div className={`text-[11px] font-mono ${theme.textMuted}`}>MRR</div>
            <div className="text-xl font-bold font-mono mt-1 text-sky-400">
              {currentStrategy.metrics.mrr.toFixed(3)}
            </div>
            <div className="text-[11px] text-emerald-400 font-mono mt-0.5">
              {selectedStrategy === 'fixed'
                ? 'Baseline (0.485)'
                : `+${(currentStrategy.metrics.mrr - 0.485).toFixed(3)} vs Base`}
            </div>
          </div>

          <div className={`p-3 rounded-lg border ${theme.surfaceSubtle}`}>
            <div className={`text-[11px] font-mono ${theme.textMuted}`}>nDCG@10</div>
            <div className="text-xl font-bold font-mono mt-1 text-emerald-400">
              {currentStrategy.metrics.ndcg10.toFixed(3)}
            </div>
            <div className="text-[11px] text-emerald-400 font-mono mt-0.5">
              {selectedStrategy === 'fixed'
                ? 'Baseline (0.534)'
                : `+${(currentStrategy.metrics.ndcg10 - 0.534).toFixed(3)} vs Base`}
            </div>
          </div>

          <div className={`p-3 rounded-lg border ${theme.surfaceSubtle}`}>
            <div className={`text-[11px] font-mono ${theme.textMuted}`}>CONTEXT INFLATION</div>
            <div className="text-sm font-bold font-mono mt-1.5">{currentStrategy.metrics.contextInflation}</div>
            <div className={`text-[10px] mt-1 ${theme.textMuted}`}>AST + MD Header Tokens</div>
          </div>

          <div className={`p-3 rounded-lg border ${theme.surfaceSubtle}`}>
            <div className={`text-[11px] font-mono ${theme.textMuted}`}>STRIPPED HEADERS</div>
            <div
              className={`text-xl font-bold font-mono mt-1 ${
                selectedStrategy === 'fixed' ? 'text-rose-400' : 'text-emerald-400'
              }`}
            >
              {currentStrategy.metrics.headerStripRate}
            </div>
            <div className={`text-[10px] mt-0.5 ${theme.textMuted}`}>Table Column Loss</div>
          </div>

          <div className={`p-3 rounded-lg border ${theme.surfaceSubtle}`}>
            <div className={`text-[11px] font-mono ${theme.textMuted}`}>EVIDENCE DROP SHARE</div>
            <div
              className={`text-xl font-bold font-mono mt-1 ${
                selectedStrategy === 'fixed' ? 'text-rose-400' : 'text-emerald-400'
              }`}
            >
              {currentStrategy.metrics.evidenceDropShare}
            </div>
            <div className={`text-[10px] mt-0.5 ${theme.textMuted}`}>Unrecovered Gold Spans</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className={`lg:col-span-5 p-5 rounded-xl border flex flex-col justify-between ${theme.surface}`}>
          <div>
            <h3 className="text-sm font-bold flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-indigo-400" />
              IR Metric Gains Across Retrieval Ablations
            </h3>
            <p className={`text-xs mt-1 ${theme.textMuted}`}>
              Evaluated across all 255 answerable OpenStax Python QA items (150 Conceptual + 105 Syntactic).
            </p>
          </div>

          <div className="h-72 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={RETRIEVAL_CHART_DATA} margin={{ top: 10, right: 12, left: -16, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme.chartGrid} />
                <XAxis dataKey="metric" stroke={theme.chartAxis} fontSize={12} />
                <YAxis domain={[0, 1]} stroke={theme.chartAxis} fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: darkMode ? '#0f172a' : '#ffffff',
                    borderColor: darkMode ? '#334155' : '#cbd5e1',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey="Fixed-Window (512t)" fill="#64748b" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Structure-Aware (MD+AST)" fill="#38bdf8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Hybrid + Reranker" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className={`mt-3 p-3 rounded-lg border text-xs ${theme.surfaceSubtle}`}>
            <span className="font-semibold text-indigo-400">Ablation Takeaway: </span>
            <span className={theme.textSecondary}>{currentStrategy.description}</span>
          </div>
        </div>

        <div className={`lg:col-span-7 p-5 rounded-xl border space-y-4 ${theme.surface}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold flex items-center gap-2">
                <Code2 className="w-4 h-4 text-emerald-400" />
                Gold Evidence Span Inspector (Strict Matching Rule)
              </h3>
              <p className={`text-xs mt-0.5 ${theme.textMuted}`}>
                Requires <code className="font-mono text-indigo-400">&ge; 50%</code> gold span coverage OR{' '}
                <code className="font-mono text-indigo-400">&ge; 80%</code> chunk containment.
              </p>
            </div>

            {currentStrategy.chunkPreview.passesStrictMatch ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                <CheckCircle2 className="w-3.5 h-3.5" />
                STRICT MATCH PASS ({currentStrategy.chunkPreview.spanCoverage.toFixed(1)}% Cov)
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-semibold bg-rose-500/15 text-rose-400 border border-rose-500/30">
                <XCircle className="w-3.5 h-3.5" />
                STRICT MATCH FAIL ({currentStrategy.chunkPreview.spanCoverage.toFixed(1)}% Cov)
              </span>
            )}
          </div>

          <div
            className={`p-3 rounded-lg border text-xs font-mono flex items-start gap-2.5 ${
              currentStrategy.chunkPreview.passesStrictMatch
                ? 'bg-emerald-950/30 border-emerald-800/60 text-emerald-300'
                : 'bg-rose-950/40 border-rose-800/70 text-rose-300'
            }`}
          >
            {currentStrategy.chunkPreview.passesStrictMatch ? (
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            )}
            <div>{currentStrategy.chunkPreview.alert}</div>
          </div>

          <div>
            <div className="flex items-center justify-between text-[11px] font-mono mb-1.5">
              <span className={theme.textMuted}>RETRIEVED TOP-1 CHUNK PAYLOAD ({currentStrategy.name})</span>
              <span className="text-indigo-400">
                Containment: {currentStrategy.chunkPreview.chunkContainment.toFixed(1)}%
              </span>
            </div>
            <pre
              className={`p-3.5 rounded-lg border text-xs font-mono overflow-x-auto leading-relaxed ${theme.codeBlock}`}
            >
              {currentStrategy.chunkPreview.rawChunk}
            </pre>
          </div>

          <div className={`p-3 rounded-lg border ${theme.surfaceSubtle}`}>
            <div className="text-[11px] font-mono uppercase text-amber-400 mb-1">
              Annotated Character-Level Gold Evidence Span (Query: &ldquo;Why does 2 ** 3 ** 2 evaluate to 512?&rdquo;)
            </div>
            <code className="text-xs font-mono block text-emerald-400">
              {currentStrategy.chunkPreview.goldSpan}
            </code>
          </div>
        </div>
      </div>
    </div>
  );
}