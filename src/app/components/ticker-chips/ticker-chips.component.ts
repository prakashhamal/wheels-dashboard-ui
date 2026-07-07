import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-ticker-chips',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ticker-chips.component.html',
  styleUrl: './ticker-chips.component.scss'
})
export class TickerChipsComponent implements OnInit {
  @Input() symbols: string[] | null = null;
  @Output() added = new EventEmitter<string>();
  @Output() removed = new EventEmitter<string>();

  private ownSymbols: string[] = [];
  loadingOwn = false;

  newTicker = '';
  addError: string | null = null;
  adding = false;
  removingSet = new Set<string>();

  constructor(private api: ApiService) {}

  ngOnInit() {
    if (this.symbols === null) {
      this.loadingOwn = true;
      this.api.tickers().subscribe({
        next: (res) => {
          this.ownSymbols = res.tickers.map(t => t.symbol);
          this.loadingOwn = false;
        },
        error: () => { this.loadingOwn = false; }
      });
    }
  }

  get displaySymbols(): string[] {
    return this.symbols !== null ? this.symbols : this.ownSymbols;
  }

  get standalone(): boolean {
    return this.symbols === null;
  }

  onAdd() {
    const ticker = this.newTicker.trim().toUpperCase();
    if (!ticker || this.adding) return;
    this.addError = null;
    this.adding = true;

    this.api.addTicker(ticker).subscribe({
      next: () => {
        this.newTicker = '';
        this.adding = false;
        if (this.standalone) {
          this.ownSymbols = [...this.ownSymbols, ticker];
        }
        this.added.emit(ticker);
      },
      error: (err) => {
        this.adding = false;
        this.addError = err?.error?.detail ?? 'Failed to add ticker';
      }
    });
  }

  onRemove(symbol: string) {
    if (this.removingSet.has(symbol)) return;
    this.removingSet.add(symbol);

    this.api.removeTicker(symbol).subscribe({
      next: () => {
        this.removingSet.delete(symbol);
        if (this.standalone) {
          this.ownSymbols = this.ownSymbols.filter(s => s !== symbol);
        }
        this.removed.emit(symbol);
      },
      error: () => {
        this.removingSet.delete(symbol);
      }
    });
  }
}
