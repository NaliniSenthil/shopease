import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent, ButtonVariant } from '../button/button.component';

export interface DataTableColumn<T = Record<string, unknown>> {
  key: Extract<keyof T, string>;
  label: string;
  align?: 'left' | 'center' | 'right';
  format?: (value: T[Extract<keyof T, string>], row: T) => string;
}

export interface DataTableAction {
  id: string;
  label: string;
  variant?: ButtonVariant;
}

export interface DataTableActionEvent<T = Record<string, unknown>> {
  actionId: string;
  row: T;
}

@Component({
  selector: 'lib-data-table',
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  templateUrl: './data-table.component.html',
  styleUrl: './data-table.component.css',
})
export class DataTableComponent<T extends object = Record<string, unknown>> {
  columns = input.required<DataTableColumn<T>[]>();
  data = input.required<T[]>();
  actions = input<DataTableAction[]>([]);
  emptyMessage = input<string>('No records found.');
  trackByKey = input<Extract<keyof T, string> | null>(null);

  rowClick = output<T>();
  actionClick = output<DataTableActionEvent<T>>();

  getCellValue(row: T, column: DataTableColumn<T>): string {
    const rawValue = row[column.key];
    if (column.format) {
      return column.format(rawValue, row);
    }
    return rawValue === null || rawValue === undefined ? '' : String(rawValue);
  }

  trackRow(index: number, row: T): unknown {
    const key = this.trackByKey();
    return key ? row[key] : index;
  }

  onAction(actionId: string, row: T, event: MouseEvent): void {
    event.stopPropagation();
    this.actionClick.emit({ actionId, row });
  }
}
