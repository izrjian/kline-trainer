import { useState } from 'react';
import { useTrainingStore } from '../store/trainingStore';

export function TradePanel() {
  const [vol, setVol] = useState('100');
  const { isTraining, position, availableCapital, currentCapital, getCurrentPrice, buy, sell, sellAll, nextStep, currentIndex, startIndex, totalDays } = useTrainingStore();
  if (!isTraining) return null;
  const price = getCurrentPrice();
  const maxBuy = price > 0 ? Math.floor(availableCapital / price / 100) * 100 : 0;
  const progress = totalDays > 0 ? ((currentIndex - startIndex) / totalDays) * 100 : 0;
  const remaining = totalDays - (currentIndex - startIndex);

  return (
    <div className="bg-white border-t">
      <div className="grid grid-cols-3 gap-2 p-2 text-center border-b text-xs">
        <div><div className="text-gray-500">总资产</div><div className="font-bold">¥{(currentCapital / 10000).toFixed(1)}万</div></div>
        <div><div className="text-gray-500">可用</div><div className="font-bold">¥{(availableCapital / 10000).toFixed(1)}万</div></div>
        <div><div className="text-gray-500">盈亏</div><div className={`font-bold ${position && position.profit >= 0 ? 'text-red-500' : 'text-green-500'}`}>{position ? (position.profit >= 0 ? '+' : '') + position.profit.toFixed(0) : '0'}</div></div>
      </div>
      {position && (
        <div className="flex justify-between px-3 py-1.5 bg-red-50 text-xs">
          <span>持仓 {position.volume}股</span><span>成本 ¥{position.avgPrice.toFixed(2)}</span>
          <span className={position.profitRate >= 0 ? 'text-red-500' : 'text-green-500'}>{position.profitRate >= 0 ? '+' : ''}{position.profitRate.toFixed(1)}%</span>
        </div>
      )}
      <div className="p-2 space-y-2">
        <div className="flex gap-1">
          {['1/4', '1/2', '全仓'].map((l, i) => (
            <button key={l} onClick={() => setVol(Math.floor(maxBuy * (i === 0 ? 0.25 : i === 1 ? 0.5 : 1) / 100) * 100 + '')} className="flex-1 py-1.5 text-xs bg-gray-100 rounded">{l}</button>
          ))}
        </div>
        <div className="flex gap-2">
          <input type="number" value={vol} onChange={e => setVol(e.target.value)} className="flex-1 px-3 py-2 border rounded text-center text-sm" placeholder="股数" />
          <button onClick={() => buy(parseInt(vol)) && setVol('100')} disabled={parseInt(vol) <= 0 || parseInt(vol) > maxBuy} className="flex-1 py-2 bg-red-500 text-white font-bold rounded disabled:bg-gray-300">买入</button>
          <button onClick={() => sell(parseInt(vol)) && setVol('100')} disabled={!position || parseInt(vol) <= 0 || parseInt(vol) > position.volume} className="flex-1 py-2 bg-green-500 text-white font-bold rounded disabled:bg-gray-300">卖出</button>
        </div>
        {position && <button onClick={sellAll} className="w-full py-2 bg-gray-800 text-white text-sm rounded">一键清仓</button>}
      </div>
      <div className="px-3 pb-2">
        <div className="flex justify-between text-xs text-gray-500 mb-1"><span>进度 {progress.toFixed(0)}%</span><span>剩余 {remaining} 天</span></div>
        <div className="h-1.5 bg-gray-200 rounded-full"><div className="h-full bg-blue-500 transition-all" style={{ width: `${progress}%` }} /></div>
        <button onClick={nextStep} disabled={remaining <= 0} className="w-full mt-2 py-3 bg-blue-500 text-white font-bold rounded disabled:bg-gray-300">{remaining <= 0 ? '训练结束' : '下一步 →'}</button>
      </div>
    </div>
  );
}
