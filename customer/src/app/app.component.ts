import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthService } from '@shopease/auth';
import { CartService } from '@shopease/cart';
import { Product, ProductService } from '@shopease/products';
import { RouterOutlet } from '@angular/router';


@Component({
  standalone: true,
  imports: [RouterModule],
  selector: 'app-root',
  template: `
    <h1>Customer Application</h1>

    <p>Login Status: {{ authService.isLoggedIn() ? 'Logged In' : 'Logged Out' }}</p>

    <button (click)="authService.login()">Login</button>
    <button (click)="authService.logout()">Logout</button>

    <section class="cart">
      <h2>Cart ({{ cartService.cartCount() }} items)</h2>
      <p class="total-price">Total Price: ₹{{ cartService.totalPrice() }}</p>

      @if (cartService.cartCount() > 0) {
        <button class="clear-cart-btn" (click)="cartService.clearCart()">Clear Cart</button>
      }

      @for (item of cartService.cartItems(); track $index) {
        <div class="cart-item">
          <span>{{ item.name }} - ₹{{ item.price }}</span>
          <button class="remove-cart-btn" (click)="cartService.removeFromCart(item.id)">Remove</button>
        </div>
      } @empty {
        <p>Your cart is empty.</p>
      }
    </section>

    <section class="products">
      <h2>Products</h2>

      @for (product of products; track product.id) {
        <article class="product-card">
          <img [src]="product.image" [alt]="product.name" />
          <h3>{{ product.name }}</h3>
          <p class="price">₹{{ product.price }}</p>
          <p class="description">{{ product.description }}</p>
          <button class="add-to-cart-btn" (click)="cartService.addToCart(product)">
            Add to Cart
          </button>
        </article>
      } @empty {
        <p>No products available.</p>
      }
    </section>
  `,
  styles: [
    `
      .cart,
      .products {
        display: grid;
        gap: 1rem;
        margin-top: 1.5rem;
      }
      .cart-item {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        border: 1px solid #e5e7eb;
        border-radius: 6px;
        padding: 0.5rem 0.75rem;
      }
      .product-card {
        border: 1px solid #d1d5db;
        border-radius: 6px;
        padding: 1rem;
      }
      .product-card img {
        max-width: 150px;
        display: block;
        margin-bottom: 0.5rem;
      }
      .price,
      .total-price {
        font-weight: 600;
      }
    `,
  ],
})
export class AppComponent {
  authService = inject(AuthService);
  cartService = inject(CartService);
  private readonly productService = inject(ProductService);

  title = 'customer';
  products: Product[] = this.productService.getProducts();
}

