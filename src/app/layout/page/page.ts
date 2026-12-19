import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductList } from '../../shared/components/product-list/product-list';
import { Sidebar } from '../../shared/components/sidebar/sidebar';

@Component({
  imports: [FormsModule, ProductList, Sidebar],
  selector: 'page',
  styleUrl: './page.css',
  templateUrl: './page.html',
})
export class Page {
  searchQuery = '';
  selectedCategory = '';
  visibleCount = 0;
  catalogLoaded = false;

  get hasNoResults() {
    return this.catalogLoaded && this.visibleCount === 0;
  }

  onVisibleCountChange(count: number) {
    this.visibleCount = count;
  }

  onCatalogLoaded() {
    this.catalogLoaded = true;
  }
}
