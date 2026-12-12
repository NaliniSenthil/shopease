import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  DataTableAction,
  DataTableColumn,
  DataTableComponent,
} from './data-table.component';

interface TestRow {
  id: number;
  name: string;
  price: number;
}

describe('DataTableComponent', () => {
  let fixture: ComponentFixture<DataTableComponent<TestRow>>;

  const columns: DataTableColumn<TestRow>[] = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Name' },
    {
      key: 'price',
      label: 'Price',
      align: 'right',
      format: (value) => `₹${value}`,
    },
  ];

  const rows: TestRow[] = [
    { id: 1, name: 'Laptop', price: 55000 },
    { id: 2, name: 'Mobile', price: 25000 },
  ];

  const actions: DataTableAction[] = [
    { id: 'edit', label: 'Edit', variant: 'primary' },
    { id: 'delete', label: 'Delete', variant: 'danger' },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataTableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DataTableComponent<TestRow>);
    fixture.componentRef.setInput('columns', columns);
    fixture.componentRef.setInput('data', rows);
    fixture.componentRef.setInput('actions', actions);
    fixture.componentRef.setInput('trackByKey', 'id');
    fixture.detectChanges();
  });

  it('should render headers, formatted rows, and action buttons', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const headers = Array.from(compiled.querySelectorAll('thead th')).map((th) =>
      th.textContent?.trim()
    );
    expect(headers).toEqual(['ID', 'Name', 'Price', 'Actions']);

    const bodyRows = compiled.querySelectorAll('tbody tr');
    expect(bodyRows.length).toBe(2);
    expect(bodyRows[0].textContent).toContain('Laptop');
    expect(bodyRows[0].textContent).toContain('₹55000');
  });

  it('should emit rowClick when a row is clicked', () => {
    const rowSpy = jest.fn();
    fixture.componentInstance.rowClick.subscribe(rowSpy);

    const firstRow = fixture.nativeElement.querySelector('tbody tr') as HTMLTableRowElement;
    firstRow.click();

    expect(rowSpy).toHaveBeenCalledWith(rows[0]);
  });

  it('should emit actionClick without triggering rowClick when an action button is clicked', () => {
    const rowSpy = jest.fn();
    const actionSpy = jest.fn();
    fixture.componentInstance.rowClick.subscribe(rowSpy);
    fixture.componentInstance.actionClick.subscribe(actionSpy);

    const editBtn = fixture.nativeElement.querySelector(
      '.lib-table__actions button'
    ) as HTMLButtonElement;
    editBtn.click();

    expect(actionSpy).toHaveBeenCalledWith({ actionId: 'edit', row: rows[0] });
    expect(rowSpy).not.toHaveBeenCalled();
  });

  it('should display emptyMessage when data is empty', () => {
    fixture.componentRef.setInput('data', []);
    fixture.componentRef.setInput('emptyMessage', 'No items available');
    fixture.detectChanges();

    const emptyCell = fixture.nativeElement.querySelector('.lib-table__empty');
    expect(emptyCell?.textContent?.trim()).toBe('No items available');
  });
});
