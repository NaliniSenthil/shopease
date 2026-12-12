import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SearchComponent } from './search.component';

describe('SearchComponent', () => {
  let fixture: ComponentFixture<SearchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SearchComponent);
    fixture.componentRef.setInput('placeholder', 'Search products...');
    fixture.detectChanges();
  });

  it('should render input with placeholder', () => {
    const inputEl = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(inputEl.placeholder).toBe('Search products...');
  });

  it('should emit searchChange on typing and searchSubmit on submit', () => {
    const changeSpy = jest.fn();
    const submitSpy = jest.fn();
    fixture.componentInstance.searchChange.subscribe(changeSpy);
    fixture.componentInstance.searchSubmit.subscribe(submitSpy);

    const inputEl = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    inputEl.value = 'Laptop';
    inputEl.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(changeSpy).toHaveBeenCalledWith('Laptop');

    const formEl = fixture.nativeElement.querySelector('form') as HTMLFormElement;
    formEl.dispatchEvent(new Event('submit'));

    expect(submitSpy).toHaveBeenCalledWith('Laptop');
  });

  it('should clear query and emit empty strings on Clear', () => {
    const changeSpy = jest.fn();
    const submitSpy = jest.fn();
    fixture.componentInstance.searchChange.subscribe(changeSpy);
    fixture.componentInstance.searchSubmit.subscribe(submitSpy);

    const inputEl = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    inputEl.value = 'Mobile';
    inputEl.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    const clearBtn = fixture.nativeElement.querySelector(
      '.lib-btn--secondary'
    ) as HTMLButtonElement;
    clearBtn.click();
    fixture.detectChanges();

    expect(inputEl.value).toBe('');
    expect(changeSpy).toHaveBeenLastCalledWith('');
    expect(submitSpy).toHaveBeenLastCalledWith('');
  });
});
