import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { forkJoin, catchError, of } from 'rxjs';
import {
  CryptoService,
  GlobalData,
  TopMovers,
  TrendingItem,
} from '../../services/crypto.service';

interface ChartPoint {
  x: number;
  y: number;
}

@Component({
  selector: 'app-dashbord',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashbord.component.html',
  styleUrl: './dashbord.component.scss',
})
export class DashbordComponent implements OnInit {
  private cryptoService = inject(CryptoService);

  public globalData: GlobalData | null = null;
  public topMovers: TopMovers | null = null;
  public trendingCoins: TrendingItem[] = [];
  public linePath = '';
  public areaPath = '';
  public chartTrendIsUp = true;
  public chartStartPrice = 0;
  public chartEndPrice = 0;
  public chartChangePercent = 0;
  public selectedDays = 7;

  public loading = true;
  public loadError = false;

  ngOnInit(): void {
    this.loadDashboardData();
  }

  private loadDashboardData(): void {
    forkJoin({
      global: this.cryptoService.getGlobalMarketData().pipe(catchError(() => of(null))),
      movers: this.cryptoService.getTopMovers('usd', 4).pipe(catchError(() => of(null))),
      trending: this.cryptoService.getTrendingCoins().pipe(catchError(() => of(null))),
      chart: this.cryptoService
        .getHistoryChart('bitcoin', 'usd', this.selectedDays)
        .pipe(catchError(() => of(null))),
    }).subscribe(({ global, movers, trending, chart }) => {
      this.globalData = global;
      this.topMovers = movers;
      this.trendingCoins = trending?.coins?.slice(0, 4) ?? [];

      if (chart?.prices?.length) {
        this.buildChartPaths(chart.prices);
      }
      this.loadError = !global && !movers && !trending && !chart;
      this.loading = false;
    });
  }

  changeChartDays(days: number): void {
    this.selectedDays = days;

    this.cryptoService
      .getHistoryChart('bitcoin', 'usd', days)
      .pipe(catchError(() => of(null)))
      .subscribe((chart) => {
        if (chart?.prices?.length) {
          this.buildChartPaths(chart.prices);
        }
      });
  }

  private buildChartPaths(prices: [number, number][]): void {
    const values = prices.map((p) => p[1]);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = max - min || 1;

    const points: ChartPoint[] = prices.map(([, price], i) => ({
      x: prices.length === 1 ? 0 : (i / (prices.length - 1)) * 100,
      y: 100 - ((price - min) / range) * 82 - 8,
    }));

    this.linePath =
      `M${points[0].x},${points[0].y} ` +
    points.slice(1).map((p) => `L${p.x},${p.y}`).join(' ');

    this.areaPath =
      `M${points[0].x},100 L${points[0].x},${points[0].y} ` +
      points.slice(1).map((p) => `L${p.x},${p.y}`).join(' ') +
    ` L${points[points.length - 1].x},100 Z`;

    this.chartStartPrice = values[0];
    this.chartEndPrice = values[values.length - 1];
    this.chartChangePercent = ((this.chartEndPrice - this.chartStartPrice) / this.chartStartPrice) * 100;
    this.chartTrendIsUp = this.chartChangePercent >= 0;
  }

  formatCompact(value: number | undefined): string {
    if (value === undefined || value === null) return '—';
    return new Intl.NumberFormat('en-US', {
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(value);
  }
}