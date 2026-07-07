import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { WheelTicker, Trade, SystemStatus, ScreenerRow, TickerSummaryData } from '../../models/ticker.model';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly base = 'http://localhost:8000';

  constructor(private http: HttpClient) {}

  health(): Observable<{ status: string; timestamp: string }> {
    return this.http.get<{ status: string; timestamp: string }>(`${this.base}/api/health`);
  }

  systemStatus(): Observable<SystemStatus> {
    return this.http.get<SystemStatus>(`${this.base}/api/system/status`);
  }

  tickers(): Observable<{ tickers: WheelTicker[]; error?: string }> {
    return this.http.get<{ tickers: WheelTicker[]; error?: string }>(`${this.base}/api/tickers`);
  }

  trades(): Observable<{ trades: Trade[]; error?: string }> {
    return this.http.get<{ trades: Trade[]; error?: string }>(`${this.base}/api/trades`);
  }

  screenerSummary(tickers?: string): Observable<{ data: ScreenerRow[] }> {
    const params = tickers ? `?tickers=${tickers}` : '';
    return this.http.get<{ data: ScreenerRow[] }>(`${this.base}/api/screener/summary${params}`);
  }

  screenerSmas(tickers?: string): Observable<{ data: ScreenerRow[] }> {
    const params = tickers ? `?tickers=${tickers}` : '';
    return this.http.get<{ data: ScreenerRow[] }>(`${this.base}/api/screener/smas${params}`);
  }

  screenerOversold(tickers?: string): Observable<{ data: ScreenerRow[] }> {
    const params = tickers ? `?tickers=${tickers}` : '';
    return this.http.get<{ data: ScreenerRow[] }>(`${this.base}/api/screener/oversold${params}`);
  }

  screenerRsi(tickers?: string): Observable<{ data: ScreenerRow[] }> {
    const params = tickers ? `?tickers=${tickers}` : '';
    return this.http.get<{ data: ScreenerRow[] }>(`${this.base}/api/screener/rsi${params}`);
  }

  screenerOptions(tickers?: string): Observable<{ data: ScreenerRow[] }> {
    const params = tickers ? `?tickers=${tickers}` : '';
    return this.http.get<{ data: ScreenerRow[] }>(`${this.base}/api/screener/options${params}`);
  }

  screenerEarnings(tickers?: string): Observable<{ data: ScreenerRow[] }> {
    const params = tickers ? `?tickers=${tickers}` : '';
    return this.http.get<{ data: ScreenerRow[] }>(`${this.base}/api/screener/earnings${params}`);
  }

  tickerSummary(symbol: string): Observable<{ data: { [symbol: string]: TickerSummaryData } }> {
    return this.http.get<{ data: { [symbol: string]: TickerSummaryData } }>(`${this.base}/api/screener/summary?tickers=${symbol}`);
  }

  screenerGoldenCross(tickers?: string): Observable<{ data: ScreenerRow[] }> {
    const params = tickers ? `?tickers=${tickers}` : '';
    return this.http.get<{ data: ScreenerRow[] }>(`${this.base}/api/screener/smas/golden-cross${params}`);
  }

  screenerDeathCross(tickers?: string): Observable<{ data: ScreenerRow[] }> {
    const params = tickers ? `?tickers=${tickers}` : '';
    return this.http.get<{ data: ScreenerRow[] }>(`${this.base}/api/screener/smas/death-cross${params}`);
  }

  addTicker(ticker: string): Observable<{ success: boolean; message: string }> {
    return this.http.post<{ success: boolean; message: string }>(`${this.base}/api/tickers/${ticker.toUpperCase()}`, {});
  }

  removeTicker(ticker: string): Observable<{ success: boolean; message: string }> {
    return this.http.delete<{ success: boolean; message: string }>(`${this.base}/api/tickers/${ticker.toUpperCase()}`);
  }
}
