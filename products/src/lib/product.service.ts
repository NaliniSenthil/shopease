import { Injectable } from '@angular/core';
import { Product } from './product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private readonly products: Product[] = [
    {
      id: 1,
      name: 'Laptop',
      price: 55000,
      image: 'laptop.jpg',
      description: 'High performance laptop',
    },
    {
      id: 2,
      name: 'Mobile',
      price: 25000,
      image: 'mobile.jpg',
      description: 'Latest smartphone',
    },
    {
      id: 3,
      name: 'Headphones',
      price: 3500,
      image: 'headphones.jpg',
      description: 'Wireless noise-cancelling headphones',
    },
  ];

  getProducts(): Product[] {
    return this.products;
  }
}
