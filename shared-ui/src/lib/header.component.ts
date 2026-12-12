import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'lib-header',
  standalone: true,
  imports: [RouterLink],
  template: `
    <header class="header">
      <h2>Shopeases</h2>

      <nav>
        <a routerLink="/">Home</a>
        <a routerLink="/products">Products</a>
        <a routerLink="/cart">Cart</a>
      </nav>
    </header>
  `,
  styles: [`
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px 30px;
      background: #222;
      color: white;
    }

    nav {
      display: flex;
      gap: 20px;
    }

    a {
      color: white;
      text-decoration: none;
    }
  `]
})
export class HeaderComponent {}