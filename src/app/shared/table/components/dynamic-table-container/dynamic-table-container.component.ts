import { Component, input, output } from '@angular/core';
import { TableColumn } from '../../model/dynamic-table.models';
import { DynamicTableHeaderComponent } from "../dynamic-table-header/dynamic-table-header.component";
import { DynamicTableFilterComponent } from "../dynamic-table-filter/dynamic-table-filter.component";
import { DynamicTableBodyComponent } from "../dynamic-table-body/dynamic-table-body.component";
import { DynamicTablePaginationComponent } from "../dynamic-table-pagination/dynamic-table-pagination.component";

@Component({
  selector: 'app-dynamic-table-container',
  imports: [DynamicTableHeaderComponent, DynamicTableFilterComponent, DynamicTableBodyComponent, DynamicTablePaginationComponent],
  templateUrl: './dynamic-table-container.component.html',
  styleUrl: './dynamic-table-container.component.scss'
})
export class DynamicTableContainerComponent<T> {

  columns = input<TableColumn[]>([]);
  paginateData = input<any>();
  length = input<number>(0);
  pageIndex = input<number>(0);
  pageSize = input<number>(0);

  pageChangeEmit = output<any>();
  filterChangeEmit = output<string>();
  sortChangesEmit = output<string>();
  onRowClickEmit = output<T>()
  filterChange(filter: string) {
    this.filterChangeEmit.emit(filter);
  }

  pageChange(page: any) {
    this.pageChangeEmit.emit(page);

  }

  sortChanges(sort: any) {
    this.sortChangesEmit.emit(sort);
  }

  onRowClick(row: T) {
    this.onRowClickEmit.emit(row)
  }

}
