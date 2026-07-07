import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CryptoService } from '../../services/crypto.service';

@Component({
  selector: 'app-dashbord',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './dashbord.component.html',
  styleUrl: './dashbord.component.scss'
})
export class DashbordComponent implements OnInit {
  private cryptoService = inject(CryptoService);

  // Estados dos nossos 4 dashboards
  public globalData: any = null;
  public topMovers: any = null;
  public trendingCoins: any[] = [];
  public chartData: any[] = [];
  public loading = true;

  ngOnInit(): void {
    this.loadDashboardData();
  }

  private loadDashboardData(): void {
    this.cryptoService.getGlobalMarketData().subscribe({
      next: (res) =>{
        console.log("Resposata" , res)
        this.globalData = res
      } ,
      error: (err) => console.error('Erro ao buscar dados globais:', err)
    });

    this.cryptoService.getTopMovers('usd', 4).subscribe({
      next: (res) => this.topMovers = res,
      error: (err) => console.error('Erro ao buscar movimentações de mercado:', err)
    });

    this.cryptoService.getTrendingCoins().subscribe({
      next: (res) => {
        // Mapeia até 4 itens conforme especificação rígida
        this.trendingCoins = res?.coins?.slice(0, 4) || [];
      },
      error: (err) => console.error('Erro ao buscar tendências:', err)
    });

    this.cryptoService.getHistoryChart('bitcoin', 'usd', 7).subscribe({
      next: (res) => {
        // Mapeia os preços históricos retornados para a montagem visual
        this.chartData = res?.prices?.slice(-15) || []; // Pega os últimos 15 pontos de variação
        this.loading = false;
      },
      error: (err) => {
        console.error('Erro ao buscar histórico do gráfico:', err);
        this.loading = false;
      }
    });
  }

  // Método auxiliar para normalizar as alturas do minigráfico CSS puro
  getChartHeight(price: number): number {
    if (!this.chartData || this.chartData.length === 0) return 0;
    const pricesOnly = this.chartData.map(p => p[1]);
    const max = Math.max(...pricesOnly);
    const min = Math.min(...pricesOnly);
    if (max === min) return 50;
    return ((price - min) / (max - min)) * 100;
  }
}