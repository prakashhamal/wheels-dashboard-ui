import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { ScreenerRow } from '../../models/ticker.model';

type Tab = 'summary' | 'smas' | 'oversold' | 'rsi' | 'options' | 'earnings' | 'golden-cross' | 'death-cross';

@Component({
  selector: 'app-screener',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './screener.component.html',
  styleUrl: './screener.component.scss'
})
export class ScreenerComponent implements OnInit {
  activeTab: Tab = 'summary';
  data: ScreenerRow[] = [];
  columns: string[] = [];
  loading = false;
  error: string | null = null;
  tickerFilter = '';

  tabs: { id: Tab; label: string }[] = [
    { id: 'summary', label: 'Summary' },
    { id: 'smas', label: 'SMAs' },
    { id: 'oversold', label: 'Oversold' },
    { id: 'rsi', label: 'RSI' },
    { id: 'options', label: 'Options' },
    { id: 'earnings', label: 'Earnings' },
    { id: 'golden-cross', label: 'Golden Cross' },
    { id: 'death-cross', label: 'Death Cross' },
  ];

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.load();
  }

  selectTab(tab: Tab) {
    this.activeTab = tab;
    this.load();
  }

  load() {
    this.loading = true;
    this.error = null;
    this.data = [];
    const tickers = this.tickerFilter.trim() || undefined;

    const req$ = this.getRequest(tickers);
    req$.subscribe({
      next: (res) => {
        this.data = Array.isArray(res.data) ? res.data : [];
        this.columns = this.data.length > 0 ? Object.keys(this.data[0]) : [];
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.error = 'Failed to load screener data';
      }
    });
  }

  private getRequest(tickers?: string) {
    switch (this.activeTab) {
      case 'summary': return this.api.screenerSummary(tickers);
      case 'smas': return this.api.screenerSmas(tickers);
      case 'oversold': return this.api.screenerOversold(tickers);
      case 'rsi': return this.api.screenerRsi(tickers);
      case 'options': return this.api.screenerOptions(tickers);
      case 'earnings': return this.api.screenerEarnings(tickers);
      case 'golden-cross': return this.api.screenerGoldenCross(tickers);
      case 'death-cross': return this.api.screenerDeathCross(tickers);
    }
  }

  formatValue(val: unknown): string {
    if (val === null || val === undefined) return '—';
    if (typeof val === 'boolean') return val ? 'Yes' : 'No';
    if (typeof val === 'number') return isNaN(val) ? '—' : val.toLocaleString();
    return String(val);
  }

  isBoolTrue(val: unknown): boolean {
    return val === true;
  }

  isBoolFalse(val: unknown): boolean {
    return val === false;
  }

  isNumber(val: unknown): boolean {
    return typeof val === 'number' && !isNaN(val);
  }
}
