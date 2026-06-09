import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);
  private api = `${environment.apiUrl}/products`;
  list(params: { search?: string; minPrice?: number; maxPrice?: number } = {}) {
    let p = new HttpParams();
    if (params.search)   p = p.set('search', params.search);
    if (params.minPrice != null) p = p.set('minPrice', params.minPrice);
    if (params.maxPrice != null) p = p.set('maxPrice', params.maxPrice);
    return this.http.get<Product[]>(this.api, { params: p });
  }
  get(id: string) { return this.http.get<Product>(`${this.api}/${id}`); }
}
