import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'tickers',
    loadComponent: () =>
      import('./components/tickers/tickers.component').then(m => m.TickersComponent)
  },
  {
    path: 'tickers/:symbol',
    loadComponent: () =>
      import('./components/ticker-summary/ticker-summary.component').then(m => m.TickerSummaryComponent)
  },
  {
    path: 'screener',
    loadComponent: () =>
      import('./components/screener/screener.component').then(m => m.ScreenerComponent)
  },
  {
    path: 'trades',
    loadComponent: () =>
      import('./components/trades/trades.component').then(m => m.TradesComponent)
  },
  {
    path: 'oversold',
    loadComponent: () =>
      import('./components/oversold/oversold.component').then(m => m.OversoldComponent)
  },
  {
    path: 'manage-tickers',
    loadComponent: () =>
      import('./components/ticker-chips/ticker-chips.component').then(m => m.TickerChipsComponent)
  },
  {
    path: 'earnings',
    loadComponent: () =>
      import('./components/earnings/earnings.component').then(m => m.EarningsComponent)
  },
];
