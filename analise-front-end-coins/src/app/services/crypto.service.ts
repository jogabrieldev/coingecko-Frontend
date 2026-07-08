import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';

interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
}

export interface GlobalData {
  active_cryptocurrencies: number;
  total_market_cap: Record<string, number>;
  total_volume: Record<string, number>;
  market_cap_percentage: Record<string, number>;
  market_cap_change_percentage_24h_usd: number;
}

export interface CoinMarket {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  price_change_percentage_24h: number;
}

export interface TopMovers {
  top_gainers: CoinMarket[];
  top_losers: CoinMarket[];
}

export interface TrendingItem {
  item: {
    id: string;
    name: string;
    symbol: string;
    thumb: string;
    market_cap_rank: number;
  };
}

export interface MarketChart {
  prices: [number, number][];
}

@Injectable({ providedIn: 'root' })
export class CryptoService {
  private http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:3000/api';

  getGlobalMarketData(): Observable<GlobalData> {
    return this.http.get<ApiResponse<{ data: GlobalData }>>(`${this.baseUrl}/market/global`).pipe(map((res) => res.data.data));
  }

  getTopMovers(vsCurrency = 'usd', limit = 5): Observable<TopMovers> {
    const params = new HttpParams().set('vs_currency', vsCurrency).set('limit', limit);
    return this.http.get<ApiResponse<TopMovers>>(`${this.baseUrl}/market/top-movers`, { params }).pipe(map((res) => res.data));
  }

  getTrendingCoins(): Observable<{ coins: TrendingItem[] }> {
    return this.http.get<ApiResponse<{ coins: TrendingItem[] }>>(`${this.baseUrl}/market/trending`).pipe(map((res) => res.data));
  }

  getHistoryChart(coinId = 'bitcoin', vsCurrency = 'usd', days = 7): Observable<MarketChart> {
    const params = new HttpParams().set('vs_currency', vsCurrency).set('days', days);
    return this.http.get<ApiResponse<MarketChart>>(`${this.baseUrl}/coins/${coinId}/chart`, { params }).pipe(map((res) => res.data));
  }
}