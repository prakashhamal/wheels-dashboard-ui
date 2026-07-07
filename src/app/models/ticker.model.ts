export interface WheelTicker {
  symbol: string;
  name: string;
  last_price: number;
  volume: number;
  market_cap: number;
  fifty_day_average: number;
  two_hundred_day_average: number;
  sector: string;
  industry: string;
  average_analyst_rating: string;
  diff_50_day: number | null;
  diff_200_day: number | null;
  is_bullish: boolean;
  is_bearish: boolean;
  ema_crossover: string | null;
}

export interface Trade {
  date: string;
  broker: string;
  ticker: string;
  strategy: string;
  strike: string;
  expiry: string;
  quantity: string;
  premium: string;
  status: string;
}

export interface SystemStatus {
  status: string;
  uptime: string;
  active_strategies: number;
  total_trades: number;
  system_metrics: {
    cpu_usage: number;
    memory_usage: number;
    active_connections: number;
    api_calls_per_min: number;
  };
}

export interface ScreenerRow {
  [key: string]: string | number | boolean | null;
}

export interface TickerPriceData {
  ticker: string;
  price: number;
  price_change_pct: number;
  target_mean_price: number | null;
  target_high_price: number | null;
  target_low_price: number | null;
}

export interface TickerVolumeData {
  ticker: string;
  volume_M: number;
}

export interface TickerSmaData {
  ticker: string;
  current_price: number;
  sma_20: number;
  sma_100: number;
  sma_200: number;
  signal: string;
}

export interface TickerRsiData {
  ticker: string;
  rsi: number;
  zone: string;
  label: string;
  stage: string;
  signal: string;
  wheel_action: string;
}

export interface TickerEarningsData {
  ticker: string;
  next_earnings_date: string | null;
  days_until: number | null;
}

export interface TickerRevRow {
  Quarter: string;
  'Revenue (B)': number;
  'QoQ Growth (%)': number | null;
}

export interface OversoldRow {
  ticker: string;
  rsi: number;
  zone: string;
  diff_20: number;
  diff_100: number;
  diff_200: number;
  score: number;
  wheel_action: string;
  error?: string;
}

export interface TickerSummaryData {
  price: TickerPriceData[];
  volume: TickerVolumeData[];
  smas: TickerSmaData[];
  rsi: TickerRsiData[];
  earnings: TickerEarningsData[];
  revs: { [symbol: string]: TickerRevRow[] | { error: string } };
}
