import { create } from 'zustand';
import type { TrainingState, Position, KLineData } from '../types';
import { generateKLineData } from '../data/mockData';

interface Store extends TrainingState {
  klineData: KLineData[]; visibleData: KLineData[];
  startTraining: () => void; resetTraining: () => void; nextStep: () => void;
  buy: (v: number) => boolean; sell: (v: number) => boolean; sellAll: () => boolean;
  getCurrentPrice: () => number; getCurrentData: () => KLineData | null;
}

const INIT = 1000000;
const initial: TrainingState = { isTraining: false, currentIndex: 0, startIndex: 0, totalDays: 0, stockCode: '000001', stockName: '平安银行', initialCapital: INIT, currentCapital: INIT, availableCapital: INIT, position: null, trades: [] };

export const useTrainingStore = create<Store>((set, get) => ({
  ...initial, klineData: [], visibleData: [],
  startTraining: () => {
    const data = generateKLineData(20 + Math.random() * 180, 365);
    const visible = Math.min(20, data.length);
    set({ ...initial, isTraining: true, klineData: data, visibleData: data.slice(0, visible), currentIndex: visible - 1, startIndex: visible - 1, totalDays: data.length - visible });
  },
  resetTraining: () => set({ ...initial, klineData: [], visibleData: [] }),
  nextStep: () => {
    const { currentIndex, klineData, position } = get();
    if (currentIndex >= klineData.length - 1) return;
    const next = currentIndex + 1;
    const curr = klineData[next];
    if (position) {
      set({ currentIndex: next, position: { ...position, currentPrice: curr.close, profit: (curr.close - position.avgPrice) * position.volume, profitRate: ((curr.close - position.avgPrice) / position.avgPrice) * 100 }, visibleData: klineData.slice(0, next + 1) });
    } else {
      set({ currentIndex: next, visibleData: klineData.slice(0, next + 1) });
    }
  },
  buy: (volume) => {
    const { availableCapital, position, getCurrentPrice, currentIndex, klineData } = get();
    const price = getCurrentPrice(); const amount = price * volume;
    if (amount > availableCapital || volume <= 0) return false;
    const newPos: Position = position ? { volume: position.volume + volume, avgPrice: (position.totalAmount + amount) / (position.volume + volume), totalAmount: position.totalAmount + amount, currentPrice: price, profit: 0, profitRate: 0 } : { volume, avgPrice: price, totalAmount: amount, currentPrice: price, profit: 0, profitRate: 0 };
    set({ availableCapital: availableCapital - amount, position: newPos, trades: [...get().trades, { id: Date.now().toString(), type: 'buy', price, volume, amount, date: String(klineData[currentIndex].time) }] });
    return true;
  },
  sell: (volume) => {
    const { position, getCurrentPrice, currentIndex, klineData, availableCapital } = get();
    if (!position || volume > position.volume || volume <= 0) return false;
    const price = getCurrentPrice(); const amount = price * volume;
    const profit = (price - position.avgPrice) * volume;
    const newPos = volume < position.volume ? { ...position, volume: position.volume - volume, totalAmount: position.avgPrice * (position.volume - volume) } : null;
    set({ availableCapital: availableCapital + amount, currentCapital: availableCapital + amount + (newPos ? newPos.currentPrice * newPos.volume : 0), position: newPos, trades: [...get().trades, { id: Date.now().toString(), type: 'sell', price, volume, amount, date: String(klineData[currentIndex].time), profit, profitRate: profit / (position.avgPrice * volume) * 100 }] });
    return true;
  },
  sellAll: () => { const p = get().position; return p ? get().sell(p.volume) : false; },
  getCurrentPrice: () => { const { currentIndex, klineData } = get(); return klineData[currentIndex]?.close || 0; },
  getCurrentData: () => { const { currentIndex, klineData } = get(); return klineData[currentIndex] || null; },
}));
