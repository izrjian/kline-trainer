import type { KLineData } from '../types';
export function generateKLineData(startPrice = 100, days = 365): KLineData[] {
  const data: KLineData[] = [];
  let price = startPrice;
  const start = new Date('2024-01-01');
  for (let i = 0; i < days; i++) {
    const d = new Date(start); d.setDate(d.getDate() + i);
    if (d.getDay() === 0 || d.getDay() === 6) continue;
    const change = (Math.random() - 0.5) * 0.1;
    const open = price; const close = price * (1 + change);
    const high = Math.max(open, close) * (1 + Math.random() * 0.03);
    const low = Math.min(open, close) * (1 - Math.random() * 0.03);
    data.push({ time: d.toISOString().split('T')[0], open: +open.toFixed(2), high: +high.toFixed(2), low: +low.toFixed(2), close: +close.toFixed(2), volume: Math.floor(Math.random() * 1000000) + 500000 });
    price = close;
  }
  return data;
}
