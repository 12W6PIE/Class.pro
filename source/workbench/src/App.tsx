import { useState } from 'react';
import { HeaderBar } from './components/HeaderBar';
import { FaithfulnessInspector } from './modules/FaithfulnessInspector';
import { HardwareMonitor } from './modules/HardwareMonitor';
import { QuantizationExplorer } from './modules/QuantizationExplorer';
import { RetrievalComparator } from './modules/RetrievalComparator';
import type {
  CategoryFilter,
  HardwareId,
  QuantOption,
  ScaleOption,
  StrategyId,
  TabId,
  ThemeClasses,
  ZenodoExportState,
} from './types/benchmark';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [activeTab, setActiveTab] = useState<TabId>('retrieval');

  const [selectedStrategy, setSelectedStrategy] = useState<StrategyId>('hybrid');
  const [selectedScale, setSelectedScale] = useState<ScaleOption>('8B');
  const [selectedQuant, setSelectedQuant] = useState<QuantOption>('Q5_K_M');

  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBenchmarkId, setSelectedBenchmarkId] = useState('OS-PY-042');

  const [selectedHardware, setSelectedHardware] = useState<HardwareId>('windows_cpu');
  const [zenodoExportState, setZenodoExportState] = useState<ZenodoExportState>('IDLE');

  const handleTriggerZenodoExport = () => {
    if (zenodoExportState === 'BUNDLING') return;
    setZenodoExportState('BUNDLING');
    setTimeout(() => {
      setZenodoExportState('DONE');
    }, 1100);
  };

  const theme: ThemeClasses = {
    bg: darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900',
    surface: darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm',
    surfaceSubtle: darkMode ? 'bg-slate-950/70 border-slate-800/80' : 'bg-slate-100/80 border-slate-200',
    textMuted: darkMode ? 'text-slate-400' : 'text-slate-500',
    textSecondary: darkMode ? 'text-slate-300' : 'text-slate-700',
    border: darkMode ? 'border-slate-800' : 'border-slate-200',
    codeBlock: darkMode
      ? 'bg-slate-950 border-slate-800 text-slate-200'
      : 'bg-slate-900 border-slate-800 text-slate-100',
    chartGrid: darkMode ? '#1e293b' : '#e2e8f0',
    chartAxis: darkMode ? '#94a3b8' : '#475569',
  };

  return (
    <div className={`min-h-screen transition-colors duration-200 font-sans ${theme.bg}`}>
      <HeaderBar
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        theme={theme}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {activeTab === 'retrieval' && (
          <RetrievalComparator
            darkMode={darkMode}
            theme={theme}
            selectedStrategy={selectedStrategy}
            onSelectStrategy={setSelectedStrategy}
          />
        )}

        {activeTab === 'quantization' && (
          <QuantizationExplorer
            darkMode={darkMode}
            theme={theme}
            selectedScale={selectedScale}
            selectedQuant={selectedQuant}
            onSelectScale={setSelectedScale}
            onSelectQuant={setSelectedQuant}
          />
        )}

        {activeTab === 'faithfulness' && (
          <FaithfulnessInspector
            darkMode={darkMode}
            theme={theme}
            categoryFilter={categoryFilter}
            searchQuery={searchQuery}
            selectedBenchmarkId={selectedBenchmarkId}
            onSelectCategory={setCategoryFilter}
            onChangeSearch={setSearchQuery}
            onSelectBenchmark={setSelectedBenchmarkId}
          />
        )}

        {activeTab === 'hardware' && (
          <HardwareMonitor
            theme={theme}
            selectedHardware={selectedHardware}
            zenodoExportState={zenodoExportState}
            onSelectHardware={setSelectedHardware}
            onTriggerZenodoExport={handleTriggerZenodoExport}
          />
        )}
      </main>
    </div>
  );
}