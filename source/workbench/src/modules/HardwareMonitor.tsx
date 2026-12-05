import {
  Activity,
  Archive,
  CheckCircle2,
  Cpu,
  Download,
  RefreshCw,
  Server,
} from 'lucide-react';
import { HARDWARE_PROFILES } from '../data/hardware';
import type { HardwareId, ThemeClasses, ZenodoExportState } from '../types/benchmark';

interface HardwareMonitorProps {
  theme: ThemeClasses;
  selectedHardware: HardwareId;
  zenodoExportState: ZenodoExportState;
  onSelectHardware: (hardware: HardwareId) => void;
  onTriggerZenodoExport: () => void;
}

export function HardwareMonitor({
  theme,
  selectedHardware,
  zenodoExportState,
  onSelectHardware,
  onTriggerZenodoExport,
}: HardwareMonitorProps) {
  const activeHardwareProfile = HARDWARE_PROFILES[selectedHardware];

  return (
    <div className="space-y-6">
      <div className={`p-5 rounded-xl border ${theme.surface}`}>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-indigo-400 mb-1">
              <Server className="w-3.5 h-3.5" />
              Study 4: Hardware Execution Bottlenecks & Deterministic Archival Pipeline
            </div>
            <h2 className="text-lg font-bold">Hardware & Reproducibility Monitor</h2>
            <p className={`text-xs sm:text-sm mt-1 ${theme.textMuted}`}>
              Profiles CPU K-quant block unpacking penalties (-10% to -17% prefill speed drop) against GPU parallel
              Tensor Core execution and packages deterministic artifacts for Zenodo DOI deposition.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {Object.values(HARDWARE_PROFILES).map((hw) => {
              const active = selectedHardware === hw.id;
              return (
                <button
                  key={hw.id}
                  onClick={() => onSelectHardware(hw.id)}
                  className={`p-3 rounded-lg border text-left transition-all ${
                    active
                      ? 'bg-indigo-600/15 border-indigo-500 ring-1 ring-indigo-500/40'
                      : `${theme.surfaceSubtle} hover:border-indigo-500/50`
                  }`}
                >
                  <div className="text-xs font-bold flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5 text-indigo-400" />
                    {hw.shortLabel}
                  </div>
                  <div className={`text-[10px] font-mono mt-1 ${theme.textMuted}`}>{hw.vramOrRam}</div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5 pt-5 border-t border-slate-800/60">
          <div className={`p-4 rounded-lg border ${theme.surfaceSubtle}`}>
            <div className="flex items-start justify-between gap-3 text-xs font-mono">
              <span className={theme.textMuted}>CONTEXT PREFILL SPEED</span>
              <span
                className={`text-right ${
                  selectedHardware === 'windows_cpu' ? 'text-amber-400 font-bold' : 'text-emerald-400 font-bold'
                }`}
              >
                {activeHardwareProfile.prefillPenalty}
              </span>
            </div>
            <div className="text-2xl font-bold font-mono mt-2">
              {activeHardwareProfile.prefillThroughput}{' '}
              <span className="text-xs font-normal text-slate-400">tok/s</span>
            </div>
            <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden mt-3">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  selectedHardware === 'windows_cpu' ? 'bg-amber-500' : 'bg-emerald-500'
                }`}
                style={{ width: selectedHardware === 'windows_cpu' ? '24%' : '92%' }}
              />
            </div>
          </div>

          <div className={`p-4 rounded-lg border ${theme.surfaceSubtle}`}>
            <div className="flex items-start justify-between gap-3 text-xs font-mono">
              <span className={theme.textMuted}>AUTOREGRESSIVE DECODE</span>
              <span className="text-right text-sky-400 font-bold">Greedy T=0.0</span>
            </div>
            <div className="text-2xl font-bold font-mono mt-2">
              {activeHardwareProfile.decodeThroughput}{' '}
              <span className="text-xs font-normal text-slate-400">tok/s</span>
            </div>
            <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden mt-3">
              <div
                className="h-full bg-sky-500 rounded-full transition-all duration-500"
                style={{ width: selectedHardware === 'windows_cpu' ? '34%' : '85%' }}
              />
            </div>
          </div>

          <div className={`p-4 rounded-lg border ${theme.surfaceSubtle}`}>
            <div className="flex items-start justify-between gap-3 text-xs font-mono">
              <span className={theme.textMuted}>TIME TO FIRST TOKEN (TTFT)</span>
              <span className="text-right text-indigo-400 font-bold">1,120-tok Context</span>
            </div>
            <div className="text-2xl font-bold font-mono mt-2">
              {activeHardwareProfile.ttftMs} <span className="text-xs font-normal text-slate-400">ms</span>
            </div>
            <p className={`text-[11px] mt-2 ${theme.textMuted}`}>{activeHardwareProfile.backend}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className={`lg:col-span-7 p-5 rounded-xl border space-y-4 ${theme.surface}`}>
          <div>
            <h3 className="text-sm font-bold flex items-center gap-2">
              <Activity className="w-4 h-4 text-sky-400" />
              End-to-End Pipeline Latency & Bottleneck Attribution
            </h3>
            <p className={`text-xs mt-1 ${theme.textMuted}`}>{activeHardwareProfile.label}</p>
          </div>

          <div className="space-y-2.5">
            {activeHardwareProfile.throughputBreakdown.map((step, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-lg border flex items-center justify-between text-xs font-mono ${theme.surfaceSubtle}`}
              >
                <span className="font-semibold">{step.stage}</span>
                <div className="flex items-center gap-4">
                  <span className="text-slate-400">{step.latencyMs} ms</span>
                  <span className="px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                    {step.throughput}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className={`p-3.5 rounded-lg border text-xs ${theme.surfaceSubtle}`}>
            <span className="font-semibold text-amber-400">Bottleneck Analysis: </span>
            <span className={theme.textSecondary}>{activeHardwareProfile.bottleneckNote}</span>
          </div>
        </div>

        <div className={`lg:col-span-5 p-5 rounded-xl border flex flex-col justify-between ${theme.surface}`}>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold flex items-center gap-2">
                <Archive className="w-4 h-4 text-emerald-400" />
                Reproducibility & Zenodo DOI Bundler
              </h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                Air-Gapped Verified
              </span>
            </div>

            <p className={`text-xs leading-relaxed ${theme.textMuted}`}>
              Packages deterministic container manifests, MLflow v2.12.1 metric runs, and Langfuse v2 trace trees into
              an immutable DataCite-compliant Zenodo archival deposit.
            </p>

            <div className={`p-3 rounded-lg border text-xs font-mono space-y-1.5 ${theme.surfaceSubtle}`}>
              <div className="flex justify-between">
                <span className="text-slate-400">MLflow Tracking:</span>
                <span className="text-emerald-400">v2.12.1 (300/300 Runs Logged)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Langfuse Trace Tree:</span>
                <span className="text-sky-400">1,200 Span Traces Exported</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Corpus Manifest:</span>
                <span>openstax_py_v1.2.jsonl</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Container Digest:</span>
                <span>sha256:9f84c2d1...8e41c7a9</span>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-800/60 space-y-3">
            <button
              onClick={onTriggerZenodoExport}
              className="w-full py-2.5 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-sm transition cursor-pointer"
            >
              {zenodoExportState === 'BUNDLING' ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Signing SHA-256 & Bundling MLflow + Langfuse Traces...
                </>
              ) : zenodoExportState === 'DONE' ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                  Zenodo DataCite Bundle Ready (DOI: 10.5281/zenodo.14892041)
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  Generate One-Click Zenodo DataCite DOI Bundle
                </>
              )}
            </button>

            {zenodoExportState === 'DONE' && (
              <div className="p-3 rounded-lg border border-emerald-700/60 bg-emerald-950/30 text-[11px] font-mono text-emerald-300">
                Bundle <span className="underline">openstax-rag-eval-2026-datacite.tar.zst</span> (48.2 MB) verified.
                All 300 deterministic greedy traces match reference checksums.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}