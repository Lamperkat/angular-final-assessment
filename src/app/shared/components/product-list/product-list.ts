import {
  Component,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Product } from '../../../models/product';
import { ProductCategory, ProductService } from '../../../services/product-service';
import { ProductCard } from '../product-card/product-card';

@Component({
  imports: [ProductCard],
  selector: 'product-list',
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList {
  productsService = inject(ProductService);
  products = signal<Product[]>([]);
  query = input('');
  category = input('');
  visibleCountChange = output<number>();
  catalogLoaded = output<void>();

  filteredProducts = computed(() => {
    const query = this.query().trim().toLowerCase();
    const products = this.products();

    if (!query) {
      return products;
    }

    return products.filter((product) =>
      product.title.toLowerCase().includes(query)
    );
  });

  constructor() {
    effect(() => {
      this.getProductByCategory(this.category());
    });

    effect(() => {
      this.visibleCountChange.emit(this.filteredProducts().length);
    });
  }

  getProducts() {
    this.productsService.getProducts().subscribe((data) => {
      this.products.set(data);
      this.catalogLoaded.emit();
    });
  }

  getProductByCategory(category: string) {
    if (!category) {
      this.getProducts();
      return;
    }

    this.productsService
      .getProductByCategory(category as ProductCategory)
      .subscribe((data) => {
        this.products.set(data);
        this.catalogLoaded.emit();
      });
  }
}
