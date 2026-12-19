import { Component, inject, input } from '@angular/core';
import { Product } from '../../../models/product';
import { CartService } from '../../../services/cart-service';

@Component({
  imports: [],
  selector: 'product-card',
  styleUrl: './product-card.css',
  templateUrl: './product-card.html',
})
export class ProductCard {
  product = input.required<Product>();
  cartService = inject(CartService);
  

  addToCart() {
    this.cartService.addToCart(this.product());
  }
}
