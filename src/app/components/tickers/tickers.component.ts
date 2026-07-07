import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import { WheelTicker } from '../../models/ticker.model';
import { TickerChipsComponent } from '../ticker-chips/ticker-chips.component';

@Component({
  selector: 'app-tickers',
  standalone: true,
  imports: [CommonModule, RouterLink, TickerChipsComponent],
  templateUrl: './tickers.component.html',
  styleUrl: './tickers.component.scss'
})
export class TickersComponent implements OnInit {
  tickers: WheelTicker[] = [];
  loading = true;
  error: string | null = null;
  selectedSector = 'All';

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadTickers();
  }

  loadTickers() {
    this.loading = true;
    this.api.tickers().subscribe({
      next: (res) => {
        this.tickers = res.tickers;
        this.loading = false;
        if (res.error) this.error = res.error;
      },
      error: () => {
        this.loading = false;
        this.error = 'Failed to load tickers';
      }
    });
  }

  get sectors(): string[] {
    const s = new Set(this.tickers.map(t => t.sector).filter(Boolean));
    return ['All', ...Array.from(s).sort()];
  }

  get filteredTickers(): WheelTicker[] {
    if (this.selectedSector === 'All') return this.tickers;
    return this.tickers.filter(t => t.sector === this.selectedSector);
  }

  get symbols(): string[] {
    return this.tickers.map(t => t.symbol);
  }

  onTickerAdded(_symbol: string) {
    this.loadTickers();
  }

  onTickerRemoved(symbol: string) {
    this.tickers = this.tickers.filter(t => t.symbol !== symbol);
  }

  formatCap(cap: number): string {
    if (cap >= 1e12) return `$${(cap / 1e12).toFixed(2)}T`;
    if (cap >= 1e9) return `$${(cap / 1e9).toFixed(2)}B`;
    if (cap >= 1e6) return `$${(cap / 1e6).toFixed(2)}M`;
    return `$${cap}`;
  }
}
