import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IProduct } from '../model/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
    private base = 'mock/products.json';
    constructor(private http: HttpClient) { }

    getAllProducts(): Observable<IProduct[]> {
        return this.http.get<IProduct[]>(this.base);
    }

    getByIdProduct(id: number): Observable<IProduct> {
        return this.http.get<IProduct>(`${this.base}/${id}`);
    }
}
