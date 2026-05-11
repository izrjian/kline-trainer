import { useEffect, useRef, useMemo } from 'react';
import { createChart, CandlestickSeries, HistogramSeries, LineSeries, type Time } from 'lightweight-charts';
import type { KLineData } from '../types';
import { useTrainingStore } from '../store/trainingStore';

export function KLineChart({ data }: { data: KLineData[] }) {
  const { position } = useTrainingStore();
  const container = useRef<HTMLDivElement>(null);
  const chartRef = useRef<any>(null);
  const candleData = useMemo(() => data.map(d => ({ time: d.time as Time, open: d.open, high: d.high, low: d.low, close: d.close })), [data]);
  const volumeData = useMemo(() => data.map(d => ({ time: d.time as Time, value: d.volume, color: d.close >= d.open ? '#ef5350' : '#26a69a' })), [data]);

  useEffect(() => {
    if (!container.current) return;
    const chart = createChart(container.current, { layout: { background: { color: '#fff' }, textColor: '#333', attributionLogo: false }, grid: { vertLines: { color: '#f0f0f0' }, horzLines: { color: '#f0f0f0' } }, rightPriceScale: { borderColor: '#ddd' }, timeScale: { borderColor: '#ddd' } });
    chartRef.current = chart;
    const candle = chart.addSeries(CandlestickSeries, { upColor: '#ef5350', downColor: '#26a69a', borderUpColor: '#ef5350', borderDownColor: '#26a69a', wickUpColor: '#ef5350', wickDownColor: '#26a69a' });
    const volume = chart.addSeries(HistogramSeries, { priceFormat: { type: 'volume' }, priceScaleId: '' });
    volume.priceScale().applyOptions({ scaleMargins: { top: 0.85, bottom: 0 } });
    const ma5 = chart.addSeries(LineSeries, { color: '#2196F3', lineWidth: 1 });
    candle.setData(candleData);
    volume.setData(volumeData);
    ma5.setData(data.map((d, i) => i >= 4 ? { time: d.time as Time, value: (data.slice(i - 4, i + 1).reduce((s, x) => s + x.close, 0)) / 5 } : null).filter(Boolean) as any);
    chart.timeScale().fitContent();
    const resize = () => chart.applyOptions({ width: container.current?.clientWidth });
    window.addEventListener('resize', resize);
    return () => { window.removeEventListener('resize', resize); chart.remove(); };
  }, [candleData, volumeData, data]);

  useEffect(() => {
    if (!chartRef.current || !position) return;
    const line = chartRef.current.addSeries(LineSeries, { color: '#FF9800', lineWidth: 1, lineStyle: 2 });
    line.setData(data.map(d => ({ time: d.time as Time, value: position.avgPrice })));
    return () => { chartRef.current?.removeSeries(line); };
  }, [position, data]);

  return <div ref={container} className="w-full" style={{ height: '50vh', minHeight: 280 }} />;
}
