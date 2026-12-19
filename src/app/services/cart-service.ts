import { inject, Service, signal } from "@angular/core";
import { Product } from "../models/product";
import { MessageService } from "./message-service";

export interface CartItem {
  product: Product;
  quantity: number;
}

@Service()
export class CartService {
  items = signal<CartItem[]>([]);
  messageService=inject(MessageService)
  addToCart(product: Product) {
    const items = this.items();
    const existing = items.find((item) => item.product.id === product.id);

    if (existing) {
      existing.quantity++;
      this.items.set([...items]);
      return;
    }

    this.items.set([...items, { product, quantity: 1 }]);
      this.messageService.show(product.title)

  }

  removeFromCart(id: number) {
    this.items.set(this.items().filter((item) => item.product.id !== id));
  }

  increase(id: number) {
    const items = this.items();
    const item = items.find((cartItem) => cartItem.product.id === id);

    if (item) {
      item.quantity++;
      this.items.set([...items]);
    }
  }

  decrease(id: number) {
    const items = this.items();
    const item = items.find((cartItem) => cartItem.product.id === id);

    if (!item) {
      return;
    }

    if (item.quantity === 1) {
      this.removeFromCart(id);
      return;
    }

    item.quantity--;
    this.items.set([...items]);
  }

  getCount() {
    return this.items().reduce((sum, item) => sum + item.quantity, 0);
  }

  getTotal() {
    return this.items().reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0,
    );
  }
}
