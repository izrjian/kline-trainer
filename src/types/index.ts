export interface KLineData { time: string | number; open: number; high: number; low: number; close: number; volume: number; }
export interface Position { volume: number; avgPrice: number; totalAmount: number; currentPrice: number; profit: number; profitRate: number; }
export interface TrainingState { isTraining: boolean; currentIndex: number; startIndex: number; totalDays: number; stockCode: string; stockName: string; initialCapital: number; currentCapital: number; availableCapital: number; position: Position | null; trades: any[]; }
