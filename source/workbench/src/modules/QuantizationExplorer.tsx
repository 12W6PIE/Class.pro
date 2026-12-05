import { useMemo } from 'react';
import { Cpu, Database, Sparkles } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { QUANTIZATION_MATRIX } from '../data/quantization';
import type { QuantOption, ScaleOption, ThemeClasses } from '../types/benchmark';

interface QuantizationExplorerProps {
  darkMode: boolean;
  theme: ThemeClasses;
  selectedScale: ScaleOption;
  selectedQuant: QuantOption;
  onSelectScale: (scale: ScaleOption) => void;
  onSelectQuant: (quant: QuantOption) => void;
}

const SCALE_OPTIONS: ScaleOption[] = ['3B', '8B', '14B'];
const QUANT_OPTIONS: QuantOption[] = ['Q4_K_M', 'Q5_K_M', 'Q8_0'];

export function QuantizationExplorer({
  darkMode,
  theme,
  selectedScale,
  selectedQuant,
  onSelectScale,
  onSelectQuant,
}: QuantizationExplorerProps) {
  const activeQuantConfig = useMemo(() => {
    return (
      QUANTIZATION_MATRIX.find(
        (row) => row.scale === selectedScale && row.quant === selectedQuant && !row.isBaseline
      ) || QUANTIZATION_MATRIX[5]
    );
  }, [selectedScale, selectedQuant]);

  const quantChartData = useMemo(() => {
    const baseline = QUANTIZATION_MATRIX[0];
    const scaleConfigs = QUANTIZATION_MATRIX.filter((r) => r.scale === selectedScale && !r.isBaseline);
    return [
      {
        name: '8B Closed-Book',
        faithfulness: baseline.nliFaithfulness,
        abstention: Number((baseline.abstentionAcc / 100).toFixed(3)),
        formatError: Number((baseline.formatFailurePct / 100).toFixed(3)),
      },
      ...scaleConfigs.map((cfg) => ({
        name: `${cfg.scale} ${cfg.quant}`,
        faithfulness: cfg.nliFaithfulness,
        abstention: Number((cfg.abstentionAcc / 100).toFixed(3)),
        formatError: Number((cfg.formatFailurePct / 100).toFixed(3)),
      })),
    ];
  }, [selectedScale]);

  return (
    <div className="space-y-6">
      <div className={`p-5 rounded-xl border ${theme.surface}`}>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-indigo-400 mb-1">
              <Cpu className="w-3.5 h-3.5" />
              Study 2: Parameter Scale vs. GGUF Bit-Precision Trade-offs
            </div>
            <h2 className="text-lg font-bold">Quantization vs. Closed-Book Matrix Explorer</h2>
            <p className={`text-xs sm:text-sm mt-1 ${theme.textMuted}`}>
              Compares local GGUF models (3B, 8B, 14B) across Q4_K_M, Q5_K_M, and Q8_0 against the{' '}
              <strong className="text-amber-400">8B Q4_K_M Closed-Book Baseline</strong> (0.312 Faithfulness / 13.3%
              Abstention).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div>
              <label className={`block text-[10px] font-mono uppercase mb-1 ${theme.textMuted}`}>
                Model Parameter Scale
              </label>
              <div className="inline-flex rounded-lg border border-slate-700 overflow-hidden">
                {SCALE_OPTIONS.map((scale) => (
                  <button
                    key={scale}
                    onClick={() => onSelectScale(scale)}
                    className={`px-3.5 py-1.5 text-xs font-mono font-bold transition ${
                      selectedScale === scale
                        ? 'bg-indigo-600 text-white'
                        : darkMode
                        ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {scale}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className={`block text-[10px] font-mono uppercase mb-1 ${theme.textMuted}`}>
                GGUF Bit-Precision
              </label>
              <div className="inline-flex rounded-lg border border-slate-700 overflow-hidden">
                {QUANT_OPTIONS.map((quant) => (
                  <button
                    key={quant}
                    onClick={() => onSelectQuant(quant)}
                    className={`px-3 py-1.5 text-xs font-mono font-bold transition ${
                      selectedQuant === quant
                        ? 'bg-emerald-600 text-white'
                        : darkMode
                        ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {quant}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-5 pt-5 border-t border-slate-800/60">
          <div className={`p-3 rounded-lg border ${theme.surfaceSubtle}`}>
            <div className={`text-[11px] font-mono ${theme.textMuted}`}>MEMORY FOOTPRINT</div>
            <div className="text-xl font-bold font-mono mt-1">{activeQuantConfig.vramGb.toFixed(1)} GB</div>
            <div className={`text-[10px] mt-0.5 ${theme.textMuted}`}>GGUF Weights + KV Cache</div>
          </div>

          <div className={`p-3 rounded-lg border ${theme.surfaceSubtle}`}>
            <div className={`text-[11px] font-mono ${theme.textMuted}`}>DECODE / PREFILL</div>
            <div className="text-lg font-bold font-mono mt-1 text-sky-400">
              {activeQuantConfig.decodeTokSec} <span className="text-xs font-normal">tok/s</span>
            </div>
            <div className={`text-[10px] font-mono mt-0.5 ${theme.textMuted}`}>
              Prefill: {activeQuantConfig.prefillTokSec} tok/s
            </div>
          </div>

          <div className={`p-3 rounded-lg border ${theme.surfaceSubtle}`}>
            <div className={`text-[11px] font-mono ${theme.textMuted}`}>NLI FAITHFULNESS</div>
            <div className="text-xl font-bold font-mono mt-1 text-emerald-400">
              {activeQuantConfig.nliFaithfulness.toFixed(3)}
            </div>
            <div className="text-[11px] font-mono text-emerald-400 mt-0.5">
              +{activeQuantConfig.netGain.toFixed(3)} vs Closed-Book
            </div>
          </div>

          <div className={`p-3 rounded-lg border ${theme.surfaceSubtle}`}>
            <div className={`text-[11px] font-mono ${theme.textMuted}`}>ABSTENTION ACC.</div>
            <div className="text-xl font-bold font-mono mt-1 text-indigo-400">
              {activeQuantConfig.abstentionAcc.toFixed(1)}%
            </div>
            <div className={`text-[10px] font-mono mt-0.5 ${theme.textMuted}`}>vs 13.3% Closed-Book</div>
          </div>

          <div
            className={`p-3 rounded-lg border ${
              activeQuantConfig.formatFailurePct > 10
                ? 'bg-rose-950/30 border-rose-700/70'
                : theme.surfaceSubtle
            }`}
          >
            <div className={`text-[11px] font-mono ${theme.textMuted}`}>JSON FORMAT FAILURE</div>
            <div
              className={`text-xl font-bold font-mono mt-1 ${
                activeQuantConfig.formatFailurePct > 10 ? 'text-rose-400' : 'text-emerald-400'
              }`}
            >
              {activeQuantConfig.formatFailurePct.toFixed(1)}%
            </div>
            <div className="text-[10px] font-mono mt-0.5 text-amber-400">
              {activeQuantConfig.formatFailurePct > 10 ? '4-Bit Schema Spike Warning' : 'Schema Stable (< 5%)'}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className={`lg:col-span-5 p-5 rounded-xl border flex flex-col justify-between ${theme.surface}`}>
          <div>
            <h3 className="text-sm font-bold flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              Net RAG Gain vs. 8B Q4_K_M Closed-Book Baseline
            </h3>
            <p className={`text-xs mt-1 ${theme.textMuted}`}>
              8B Q4_K_M RAG achieves <strong className="text-emerald-400">0.742</strong> NLI Faithfulness vs.{' '}
              <strong className="text-rose-400">0.312</strong> Closed-Book (<strong>+0.430 net gain</strong>).
            </p>
          </div>

          <div className="h-72 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={quantChartData} margin={{ top: 10, right: 12, left: -10, bottom: 16 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme.chartGrid} />
                <XAxis
                  dataKey="name"
                  stroke={theme.chartAxis}
                  fontSize={10}
                  angle={-12}
                  textAnchor="end"
                  interval={0}
                  height={40}
                />
                <YAxis domain={[0, 1]} stroke={theme.chartAxis} fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: darkMode ? '#0f172a' : '#ffffff',
                    borderColor: darkMode ? '#334155' : '#cbd5e1',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
                <ReferenceLine y={0.312} stroke="#f43f5e" strokeDasharray="4 4" />
                <Bar dataKey="faithfulness" name="NLI Faithfulness" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="abstention" name="Abstention Rate" fill="#6366f1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="formatError" name="JSON Format Failure" fill="#f43f5e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className={`mt-2 p-3 rounded-lg border text-xs ${theme.surfaceSubtle}`}>
            <span className="font-semibold text-amber-400">Quantization Finding: </span>
            <span className={theme.textSecondary}>
              Aggressive 4-bit quantization (Q4_K_M) induces a <strong>19.4%</strong> JSON schema failure spike on 3B
              models; stepping up to <strong>Q5_K_M</strong> cuts schema failures by &gt;55% with minimal VRAM overhead.
            </span>
          </div>
        </div>

        <div className={`lg:col-span-7 p-5 rounded-xl border overflow-hidden ${theme.surface}`}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold flex items-center gap-2">
              <Database className="w-4 h-4 text-indigo-400" />
              Complete 10-Configuration Matrix Telemetry
            </h3>
            <span className="text-[11px] font-mono text-indigo-400">Click any row to inspect</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs font-mono">
              <thead>
                <tr className={`border-b ${theme.border} ${theme.textMuted}`}>
                  <th className="py-2.5 px-2">Config</th>
                  <th className="py-2.5 px-2">Mode</th>
                  <th className="py-2.5 px-2 text-right">VRAM</th>
                  <th className="py-2.5 px-2 text-right">Decode</th>
                  <th className="py-2.5 px-2 text-right">Prefill</th>
                  <th className="py-2.5 px-2 text-right">NLI Score</th>
                  <th className="py-2.5 px-2 text-right">Fmt Err</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {QUANTIZATION_MATRIX.map((row) => {
                  const isSelected = !row.isBaseline && row.scale === selectedScale && row.quant === selectedQuant;
                  return (
                    <tr
                      key={row.id}
                      onClick={() => {
                        if (!row.isBaseline) {
                          onSelectScale(row.scale);
                          onSelectQuant(row.quant);
                        }
                      }}
                      className={`cursor-pointer transition-colors ${
                        row.isBaseline
                          ? 'bg-rose-500/10 text-rose-300'
                          : isSelected
                          ? 'bg-indigo-600/20 text-indigo-300 font-semibold'
                          : 'hover:bg-slate-800/40'
                      }`}
                    >
                      <td className="py-2 px-2 whitespace-nowrap">
                        {row.scale} {row.quant}
                      </td>
                      <td className="py-2 px-2 whitespace-nowrap">
                        {row.isBaseline ? (
                          <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[10px]">
                            Closed-Book
                          </span>
                        ) : (
                          <span className="text-slate-400">Hybrid RAG</span>
                        )}
                      </td>
                      <td className="py-2 px-2 text-right">{row.vramGb.toFixed(1)}G</td>
                      <td className="py-2 px-2 text-right">{row.decodeTokSec.toFixed(1)}</td>
                      <td className="py-2 px-2 text-right">{row.prefillTokSec.toFixed(0)}</td>
                      <td className="py-2 px-2 text-right font-bold text-emerald-400">
                        {row.nliFaithfulness.toFixed(3)}
                      </td>
                      <td
                        className={`py-2 px-2 text-right ${
                          row.formatFailurePct > 10 ? 'text-rose-400 font-bold' : 'text-slate-400'
                        }`}
                      >
                        {row.formatFailurePct.toFixed(1)}%
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}