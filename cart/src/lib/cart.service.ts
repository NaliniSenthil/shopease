import { Injectable, computed, signal } from '@angular/core';
import { Product } from '@shopease/products';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  readonly cartItems = signal<Product[]>([]);

  readonly cartCount = computed(() => this.cartItems().length);

  readonly totalPrice = computed(() =>
    this.cartItems().reduce((sum, item) => sum + item.price, 0)
  );

  addToCart(product: Product): void {
    this.cartItems.update((items) => [...items, product]);
  }

  removeFromCart(productId: number): void {
    this.cartItems.update((items) => {
      const index = items.findIndex((item) => item.id === productId);
      if (index === -1) {
        return items;
      }
      return [...items.slice(0, index), ...items.slice(index + 1)];
    });
  }

  clearCart(): void {
    this.cartItems.set([]);
  }
}
