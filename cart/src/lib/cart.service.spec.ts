import { TestBed } from '@angular/core/testing';
import { Product } from '@shopease/products';
import { CartService } from './cart.service';

describe('CartService', () => {
  let service: CartService;

  const laptop: Product = {
    id: 1,
    name: 'Laptop',
    price: 55000,
    image: 'laptop.jpg',
    description: 'High performance laptop',
  };

  const mobile: Product = {
    id: 2,
    name: 'Mobile',
    price: 25000,
    image: 'mobile.jpg',
    description: 'Latest smartphone',
  };

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CartService);
  });

  it('should be created with empty cart', () => {
    expect(service).toBeTruthy();
    expect(service.cartItems()).toEqual([]);
    expect(service.cartCount()).toBe(0);
    expect(service.totalPrice()).toBe(0);
  });

  it('should add products and compute cartCount and totalPrice', () => {
    service.addToCart(laptop);
    service.addToCart(mobile);

    expect(service.cartItems()).toEqual([laptop, mobile]);
    expect(service.cartCount()).toBe(2);
    expect(service.totalPrice()).toBe(80000);
  });

  it('should remove a product by productId', () => {
    service.addToCart(laptop);
    service.addToCart(mobile);
    service.removeFromCart(laptop.id);

    expect(service.cartItems()).toEqual([mobile]);
    expect(service.cartCount()).toBe(1);
    expect(service.totalPrice()).toBe(25000);
  });

  it('should clear all products from the cart', () => {
    service.addToCart(laptop);
    service.addToCart(mobile);
    service.clearCart();

    expect(service.cartItems()).toEqual([]);
    expect(service.cartCount()).toBe(0);
    expect(service.totalPrice()).toBe(0);
  });
});
