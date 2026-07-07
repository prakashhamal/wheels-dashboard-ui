import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import {
  TickerSummaryData,
  TickerPriceData,
  TickerVolumeData,
  TickerSmaData,
  TickerRsiData,
  TickerEarningsData,
  TickerRevRow,
} from '../../models/ticker.model';

@Component({
  selector: 'app-ticker-summary',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './ticker-summary.component.html',
  styleUrl: './ticker-summary.component.scss',
})
export class TickerSummaryComponent implements OnInit {
  symbol = '';
  loading = true;
  error: string | null = null;

  price: TickerPriceData | null = null;
  volume: TickerVolumeData | null = null;
  smas: TickerSmaData | null = null;
  rsi: TickerRsiData | null = null;
  earnings: TickerEarningsData | null = null;
  revRows: TickerRevRow[] = [];
  revsError: string | null = null;

  constructor(private route: ActivatedRoute, private api: ApiService) {}

  ngOnInit() {
    this.symbol = (this.route.snapshot.paramMap.get('symbol') ?? '').toUpperCase();
    this.api.tickerSummary(this.symbol).subscribe({
      next: (res) => {
        const data: TickerSummaryData = res.data[this.symbol];
        if (!data) {
          this.error = `No summary data returned for ${this.symbol}`;
          this.loading = false;
          return;
        }
        this.price = data.price?.[0] ?? null;
        this.volume = data.volume?.[0] ?? null;
        this.smas = data.smas?.[0] ?? null;
        this.rsi = data.rsi?.[0] ?? null;
        this.earnings = data.earnings?.[0] ?? null;
        const revEntry = data.revs?.[this.symbol];
        if (Array.isArray(revEntry)) {
          this.revRows = revEntry;
        } else if (revEntry && 'error' in revEntry) {
          this.revsError = revEntry.error;
        }
        this.loading = false;
      },
      error: () => {
        this.error = `Failed to load summary for ${this.symbol}`;
        this.loading = false;
      },
    });
  }
}
