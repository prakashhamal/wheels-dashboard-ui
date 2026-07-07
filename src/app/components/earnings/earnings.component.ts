import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { TickerEarningsData } from '../../models/ticker.model';

interface EarningsGroup {
  date: string;
  label: string;
  daysUntil: number;
  urgency: 'critical' | 'warning' | 'soon' | 'normal';
  tickers: string[];
}

@Component({
  selector: 'app-earnings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './earnings.component.html',
  styleUrl: './earnings.component.scss'
})
export class EarningsComponent implements OnInit {
  loading = false;
  error: string | null = null;
  tickerFilter = '';
  groups: EarningsGroup[] = [];
  noDateTickers: string[] = [];
  totalCount = 0;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading = true;
    this.error = null;
    this.groups = [];
    this.noDateTickers = [];
    const tickers = this.tickerFilter.trim() || undefined;

    this.api.screenerEarnings(tickers).subscribe({
      next: (res) => {
        const rows = (res.data as unknown as TickerEarningsData[]) ?? [];
        this.totalCount = rows.length;
        this.buildGroups(rows);
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.error = 'Failed to load earnings data';
      }
    });
  }

  private buildGroups(rows: TickerEarningsData[]) {
    const map = new Map<string, { daysUntil: number; tickers: string[] }>();

    for (const row of rows) {
      if (!row.next_earnings_date || row.days_until === null) {
        this.noDateTickers.push(row.ticker);
        continue;
      }
      const key = row.next_earnings_date;
      if (!map.has(key)) {
        map.set(key, { daysUntil: row.days_until, tickers: [] });
      }
      map.get(key)!.tickers.push(row.ticker);
    }

    this.groups = Array.from(map.entries())
      .sort((a, b) => a[1].daysUntil - b[1].daysUntil)
      .map(([date, { daysUntil, tickers }]) => ({
        date,
        label: this.formatDate(date, daysUntil),
        daysUntil,
        urgency: this.urgency(daysUntil),
        tickers,
      }));
  }

  private formatDate(dateStr: string, daysUntil: number): string {
    const d = new Date(dateStr + 'T00:00:00');
    const weekday = d.toLocaleDateString('en-US', { weekday: 'short' });
    const month = d.toLocaleDateString('en-US', { month: 'short' });
    const day = d.getDate();
    const suffix = daysUntil === 0 ? 'Today' : daysUntil === 1 ? 'Tomorrow' : `in ${daysUntil}d`;
    return `${weekday}, ${month} ${day}  ·  ${suffix}`;
  }

  private urgency(days: number): 'critical' | 'warning' | 'soon' | 'normal' {
    if (days <= 7) return 'critical';
    if (days <= 14) return 'warning';
    if (days <= 30) return 'soon';
    return 'normal';
  }
}
