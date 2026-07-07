import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/services/api.service';
import { Trade } from '../../models/ticker.model';

@Component({
  selector: 'app-trades',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trades.component.html',
  styleUrl: './trades.component.scss'
})
export class TradesComponent implements OnInit {
  trades: Trade[] = [];
  loading = true;
  error: string | null = null;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.trades().subscribe({
      next: (res) => {
        this.trades = res.trades;
        this.loading = false;
        if (res.error) this.error = res.error;
      },
      error: () => {
        this.loading = false;
        this.error = 'Failed to load trade log';
      }
    });
  }

  statusClass(status: string): string {
    const s = status.toLowerCase();
    if (s.includes('open') || s.includes('active')) return 'open';
    if (s.includes('close') || s.includes('expired') || s.includes('assigned')) return 'closed';
    if (s.includes('profit') || s.includes('win')) return 'profit';
    return 'default';
  }
}
