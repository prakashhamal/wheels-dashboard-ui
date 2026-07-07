import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/services/api.service';
import { SystemStatus } from '../../models/ticker.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  status: SystemStatus | null = null;
  health: { status: string; timestamp: string } | null = null;
  loading = true;
  error: string | null = null;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.health().subscribe({
      next: (h) => (this.health = h),
      error: () => (this.error = 'API unreachable')
    });
    this.api.systemStatus().subscribe({
      next: (s) => {
        this.status = s;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.error = 'Failed to load system status';
      }
    });
  }
}
