import { Component, input, output } from '@angular/core';
import { TableColumn } from '../../model/dynamic-table.models';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-dynamic-table-header',
  imports: [MatTableModule, MatIconModule],
  templateUrl: './dynamic-table-header.component.html',
  styleUrl: './dynamic-table-header.component.scss'
})
export class DynamicTableHeaderComponent {

  columns = input<TableColumn[]>([]);
  sortChange = output();

  currentSort: any = { sortField: null, sortDirection: '' };

   sort(sortField: string) {

    let sortDirection = 'asc';
    if (this.currentSort.sortField === sortField) {
      sortDirection = this.currentSort.sortDirection === 'asc' ? 'desc' : '';
    }

    this.currentSort = { sortField, sortDirection };

    this.sortChange.emit(this.currentSort);
  }

    get displayedColumns() {
    return this.columns().map(c => c.field);
  }
}
