import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthService } from '@shopease/auth';
import { ProductsComponent } from '@shopease/products';

@Component({
  standalone: true,
  imports: [RouterModule, ProductsComponent],
  selector: 'app-root',
  template: `
    <h1>Admin Application</h1>

    <p>Login Status: {{ authService.isLoggedIn() ? 'Logged In' : 'Logged Out' }}</p>

    <button (click)="authService.login()">Login</button>
    <button (click)="authService.logout()">Logout</button>

    <lib-products></lib-products>
  `,
})
export class AppComponent {
  authService = inject(AuthService);
  title = 'admin';
}
