import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import { OversoldRow } from '../../models/ticker.model';

@Component({
  selector: 'app-oversold',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './oversold.component.html',
  styleUrl: './oversold.component.scss'
})
export class OversoldComponent implements OnInit {
  rows: OversoldRow[] = [];
  loading = false;
  error: string | null = null;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading = true;
    this.error = null;
    this.rows = [];
    this.api.screenerOversold().subscribe({
      next: (res) => {
        this.rows = (res.data as unknown as OversoldRow[]) ?? [];
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load oversold data';
        this.loading = false;
      }
    });
  }

  zoneClass(zone: string): string {
    if (!zone) return '';
    const z = zone.toLowerCase();
    if (z.includes('oversold')) return 'zone-oversold';
    if (z.includes('overbought')) return 'zone-overbought';
    return 'zone-neutral';
  }

  diffClass(val: number): string {
    if (val === null || val === undefined) return '';
    return val < 0 ? 'neg' : 'pos';
  }

  scoreClass(score: number): string {
    if (score >= 20) return 'score-high';
    if (score >= 5) return 'score-mid';
    return 'score-low';
  }
}
