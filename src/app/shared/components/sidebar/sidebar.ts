import { Component, inject } from '@angular/core';
import { CartService } from '../../../services/cart-service';

@Component({
  imports: [],
  selector: 'sidebar',
  styleUrl: './sidebar.css',
  templateUrl: './sidebar.html',
})
export class Sidebar {
  cartService = inject(CartService);
}
