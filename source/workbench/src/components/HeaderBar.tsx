import {
  AlertTriangle,
  Cpu,
  HardDrive,
  Layers,
  Lock,
  Moon,
  ShieldCheck,
  Sliders,
  Sun,
  Terminal,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { BENCHMARK_META } from '../data/meta';
import type { TabId, ThemeClasses } from '../types/benchmark';

interface HeaderBarProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  theme: ThemeClasses;
}

interface NavTab {
  id: TabId;
  label: string;
  short: string;
  icon: LucideIcon;
  metricTag: string;
}

const NAV_TABS: NavTab[] = [
  {
    id: 'retrieval',
    label: '1. Retrieval Strategy Comparator',
    short: '1. Retrieval Ablations',
    icon: Layers,
    metricTag: 'nDCG@10: 0.792',
  },
  {
    id: 'quantization',
    label: '2. Quantization vs. Closed-Book Matrix',
    short: '2. Quantization Matrix',
    icon: Sliders,
    metricTag: '+0.430 NLI Gain',
  },
  {
    id: 'faithfulness',
    label: '3. Faithfulness & Abstention Inspector',
    short: '3. NLI & Abstention',
    icon: ShieldCheck,
    metricTag: 'κ = 0.78',
  },
  {
    id: 'hardware',
    label: '4. Hardware & Reproducibility Monitor',
    short: '4. Hardware & DOI',
    icon: HardDrive,
    metricTag: 'Zenodo DOI Ready',
  },
];

export function HeaderBar({
  darkMode,
  onToggleDarkMode,
  activeTab,
  onSelectTab,
  theme,
}: HeaderBarProps) {
  return (
    <>
      <div className="bg-amber-500/15 border-b border-amber-500/30 px-4 py-1.5 text-center">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-2 text-xs font-mono tracking-wide text-amber-400">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 font-bold text-amber-300">
            <AlertTriangle className="w-3.5 h-3.5" />
            SIMULATED BENCHMARK PREVIEW DATA
          </span>
          <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>
            Pre-populated with calibrated OpenStax Python 300-item ablation telemetry for interactive evaluation.
          </span>
        </div>
      </div>

      <header className={`border-b ${theme.border} ${darkMode ? 'bg-slate-900/95' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-indigo-600 text-white shadow-sm">
                  <Terminal className="w-5 h-5" />
                </div>
                <div>
                  <h1 className="text-lg sm:text-xl font-bold tracking-tight flex flex-wrap items-center gap-2">
                    <span>Local Educational RAG Evaluation Workbench</span>
                    <span className="hidden sm:inline-block whitespace-nowrap shrink-0 text-[11px] font-mono uppercase px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-400 border border-indigo-500/30">
                      v1.0.4-MVP
                    </span>
                  </h1>
                  <p className={`text-xs sm:text-sm mt-0.5 ${theme.textMuted}`}>
                    <strong className={darkMode ? 'text-slate-200' : 'text-slate-800'}>
                      OpenStax Python 300-Item Benchmark
                    </strong>{' '}
                    (255 Answerable: 150 Conceptual + 105 Syntactic | 45 Abstention Probes)
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono border ${
                  darkMode
                    ? 'bg-emerald-950/50 border-emerald-800/70 text-emerald-300'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                }`}
              >
                <Lock className="w-3.5 h-3.5 text-emerald-500" />
                {BENCHMARK_META.dockerEnv}
              </span>

              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono border ${
                  darkMode
                    ? 'bg-sky-950/50 border-sky-800/70 text-sky-300'
                    : 'bg-sky-50 border-sky-200 text-sky-800'
                }`}
              >
                <Cpu className="w-3.5 h-3.5 text-sky-500" />
                {BENCHMARK_META.runtimeEnv}
              </span>

              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono border ${
                  darkMode
                    ? 'bg-purple-950/50 border-purple-800/70 text-purple-300'
                    : 'bg-purple-50 border-purple-200 text-purple-800'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5 text-purple-500" />
                SHA-256 Digest Verified
              </span>

              <button
                onClick={onToggleDarkMode}
                aria-label="Toggle Theme"
                className={`ml-auto lg:ml-1 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition ${
                  darkMode
                    ? 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200'
                    : 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-800'
                }`}
              >
                {darkMode ? (
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                ) : (
                  <Moon className="w-3.5 h-3.5 text-slate-700" />
                )}
                <span>{darkMode ? 'Light' : 'Dark'}</span>
              </button>
            </div>
          </div>
        </div>

        <nav
          className={`sticky top-0 z-30 border-t ${theme.border} ${
            darkMode ? 'bg-slate-900/95 backdrop-blur' : 'bg-white/95 backdrop-blur'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex overflow-x-auto no-scrollbar">
            {NAV_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onSelectTab(tab.id)}
                  className={`group flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-medium border-b-2 whitespace-nowrap transition-all ${
                    isActive
                      ? 'border-indigo-500 text-indigo-400'
                      : `border-transparent ${theme.textMuted} hover:text-indigo-400`
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : ''}`} />
                  <span className="hidden xl:inline">{tab.label}</span>
                  <span className="xl:hidden">{tab.short}</span>
                  <span
                    className={`hidden xl:inline-block text-[10px] font-mono px-1.5 py-0.5 rounded ${
                      isActive
                        ? 'bg-indigo-500/20 text-indigo-300'
                        : darkMode
                        ? 'bg-slate-800 text-slate-400'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {tab.metricTag}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      </header>
    </>
  );
}