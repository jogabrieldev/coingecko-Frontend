import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CryptoService {
  private http = inject(HttpClient);

  private readonly baseUrl = 'http://localhost:3000/api'; 

  getGlobalMarketData(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/market/global`);
  }

  getTopMovers(vsCurrency = 'usd', limit = 5): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/market/top-movers?vs_currency=${vsCurrency}&limit=${limit}`);
  }

  getTrendingCoins(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/market/trending`);
  }

  getHistoryChart(coinId = 'bitcoin', vsCurrency = 'usd', days = 7): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/coins/${coinId}/chart?vs_currency=${vsCurrency}&days=${days}`);
  }
}