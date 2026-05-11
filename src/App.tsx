import { useState } from 'react';
import { StartScreen } from './components/StartScreen';
import { KLineChart } from './components/KLineChart';
import { StockInfo } from './components/StockInfo';
import { TradePanel } from './components/TradePanel';
import { useTrainingStore } from './store/trainingStore';

function App() {
  const [started, setStarted] = useState(false);
  const { isTraining, visibleData, resetTraining } = useTrainingStore();
  if (!started || !isTraining) return <StartScreen onStart={() => setStarted(true)} />;
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <header className="bg-white shadow-sm px-3 py-2 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center text-white">📈</div>
          <span className="font-bold text-sm">K线训练营</span>
        </div>
        <button onClick={() => { resetTraining(); setStarted(false); }} className="text-xs text-gray-500 px-2 py-1 bg-gray-100 rounded">重新开始</button>
      </header>
      <main className="flex-1 overflow-auto">
        <StockInfo />
        <KLineChart data={visibleData} />
      </main>
      <footer className="sticky bottom-0">
        <TradePanel />
      </footer>
    </div>
  );
}

export default App;
