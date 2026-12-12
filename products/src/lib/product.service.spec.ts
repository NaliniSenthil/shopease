import { TestBed } from '@angular/core/testing';

import { ProductService } from './product.service';

describe('ProductService', () => {
  let service: ProductService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return sample products', () => {
    const products = service.getProducts();
    expect(products.length).toBe(3);
    expect(products[0]).toEqual({
      id: 1,
      name: 'Laptop',
      price: 55000,
      image: 'laptop.jpg',
      description: 'High performance laptop',
    });
  });
});
