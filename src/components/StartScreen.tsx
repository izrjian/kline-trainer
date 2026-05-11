import { useTrainingStore } from '../store/trainingStore';

export function StartScreen({ onStart }: { onStart: () => void }) {
  const { startTraining } = useTrainingStore();
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl mx-auto mb-3 flex items-center justify-center text-white text-2xl">📈</div>
        <h1 className="text-2xl font-bold">K线训练营</h1>
        <p className="text-sm text-gray-500 mt-1">零风险提升交易技术</p>
        <div className="space-y-2 my-6 text-left">
          {['真实历史数据模拟', '零风险交易训练', '提升盘感与决策'].map(t => <div key={t} className="flex items-center gap-2 p-2 bg-gray-50 rounded"><span className="text-blue-500">✓</span><span className="text-sm">{t}</span></div>)}
        </div>
        <button onClick={() => { startTraining(); onStart(); }} className="w-full py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold rounded-xl">开始训练</button>
        <p className="text-xs text-gray-400 mt-3">初始资金100万 · 约240个交易日</p>
      </div>
    </div>
  );
}
