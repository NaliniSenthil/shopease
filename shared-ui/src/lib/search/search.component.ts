import { Component, effect, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'lib-search',
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css',
})
export class SearchComponent {
  placeholder = input<string>('Search...');
  value = input<string>('');
  buttonLabel = input<string>('Search');
  showClear = input<boolean>(true);

  searchChange = output<string>();
  searchSubmit = output<string>();

  readonly query = signal<string>('');

  constructor() {
    effect(
      () => {
        this.query.set(this.value());
      },
      { allowSignalWrites: true }
    );
  }

  onInput(event: Event): void {
    const nextValue = (event.target as HTMLInputElement).value;
    this.query.set(nextValue);
    this.searchChange.emit(nextValue);
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    this.searchSubmit.emit(this.query().trim());
  }

  onClear(): void {
    this.query.set('');
    this.searchChange.emit('');
    this.searchSubmit.emit('');
  }
}
