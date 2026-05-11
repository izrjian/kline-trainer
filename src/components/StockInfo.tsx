import { useTrainingStore } from '../store/trainingStore';

export function StockInfo() {
  const { stockName, stockCode, getCurrentData, position } = useTrainingStore();
  const d = getCurrentData();
  if (!d) return null;
  const change = d.close - d.open;
  const isUp = change >= 0;
  return (
    <div className="bg-white p-3 border-b">
      <div className="flex justify-between items-center">
        <div><h2 className="text-lg font-bold">{stockName}</h2><span className="text-xs text-gray-500">{stockCode}</span></div>
        <div className="text-right">
          <div className={`text-xl font-bold ${isUp ? 'text-red-500' : 'text-green-500'}`}>¥{d.close.toFixed(2)}</div>
          <div className={`text-xs ${isUp ? 'text-red-500' : 'text-green-500'}`}>{isUp ? '+' : ''}{change.toFixed(2)} ({isUp ? '+' : ''}{(change / d.open * 100).toFixed(2)}%)</div>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-2 mt-2 text-xs">
        <div><span className="text-gray-500">开</span> {d.open.toFixed(2)}</div>
        <div><span className="text-gray-500">高</span> <span className="text-red-500">{d.high.toFixed(2)}</span></div>
        <div><span className="text-gray-500">低</span> <span className="text-green-500">{d.low.toFixed(2)}</span></div>
        <div><span className="text-gray-500">持仓</span> {position ? position.volume : 0}</div>
      </div>
    </div>
  );
}
