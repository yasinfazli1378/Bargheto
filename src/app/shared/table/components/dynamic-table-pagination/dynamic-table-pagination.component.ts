import { Component, input, output } from '@angular/core';
import { MatPaginatorModule } from '@angular/material/paginator';

@Component({
  selector: 'app-dynamic-table-pagination',
  imports: [MatPaginatorModule],
  templateUrl: './dynamic-table-pagination.component.html',
  styleUrl: './dynamic-table-pagination.component.scss'
})
export class DynamicTablePaginationComponent {
  length = input<number>(0);
  pageIndex = input<number>(0);
  pageSize = input<number>(0);

  pageChange = output<any>();


  onPage(e: any) {
    this.pageChange.emit({
      pageIndex: e.pageIndex,
      pageSize: e.pageSize
    });
  }
}
