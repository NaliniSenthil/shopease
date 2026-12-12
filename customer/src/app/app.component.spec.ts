import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { RouterModule } from '@angular/router';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent, RouterModule.forRoot([])],
    }).compileComponents();
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(
      'Customer Application'
    );
  });

  it('should render products from ProductService', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const cards = compiled.querySelectorAll('.product-card');
    expect(cards.length).toBe(3);
    expect(compiled.textContent).toContain('Laptop');
    expect(compiled.textContent).toContain('55000');
    expect(compiled.textContent).toContain('High performance laptop');
    const firstImg = compiled.querySelector('.product-card img') as HTMLImageElement;
    expect(firstImg?.getAttribute('src')).toBe('laptop.jpg');
  });

  it('should add, remove, and clear products in cart', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    const addButtons = compiled.querySelectorAll<HTMLButtonElement>('.add-to-cart-btn');
    addButtons[0].click();
    addButtons[1].click();
    fixture.detectChanges();

    expect(compiled.querySelector('.cart h2')?.textContent).toContain('2 items');
    expect(compiled.querySelector('.total-price')?.textContent).toContain('80000');
    expect(compiled.querySelectorAll('.cart-item').length).toBe(2);

    const removeBtn = compiled.querySelector<HTMLButtonElement>('.remove-cart-btn');
    removeBtn?.click();
    fixture.detectChanges();

    expect(compiled.querySelector('.cart h2')?.textContent).toContain('1 items');
    expect(compiled.querySelector('.total-price')?.textContent).toContain('25000');

    const clearBtn = compiled.querySelector<HTMLButtonElement>('.clear-cart-btn');
    clearBtn?.click();
    fixture.detectChanges();

    expect(compiled.querySelector('.cart h2')?.textContent).toContain('0 items');
    expect(compiled.querySelector('.total-price')?.textContent).toContain('0');
    expect(compiled.querySelector('.cart')?.textContent).toContain('Your cart is empty.');
  });

  it(`should have as title 'customer'`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('customer');
  });
});
