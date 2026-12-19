import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Product } from '../models/product';

export type ProductCategory = 'Headphones' | 'Laptops' | 'Smartphones';

@Service()
export class ProductService {
  httpClient = inject(HttpClient);

  getProducts() {
    return this.httpClient.get<Product[]>('http://localhost:3000/products');
  }

  getProductByCategory(category: ProductCategory) {
    return this.httpClient.get<Product[]>('http://localhost:3000/products', {
      params: { category },
    });
  }
}
