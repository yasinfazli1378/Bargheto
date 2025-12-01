import { ChangeDetectionStrategy, Component, computed, inject, OnInit, signal } from '@angular/core';

import { DynamicTableContainerComponent } from "../../../../shared/table/components/dynamic-table-container/dynamic-table-container.component";
import { TableColumn, TableFilter, TableState } from '../../../../shared/table/model/dynamic-table.models';
import { ProductService } from '../../service/product.service';
import { IProduct } from '../../model/product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    DynamicTableContainerComponent
  ],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductListComponent implements OnInit {

  columns = signal<TableColumn[]>([
    { field: 'name', title: 'Name' },
    { field: 'age', title: 'Age', },
    { field: 'city', title: 'City' },
    { field: 'price', title: 'Price' }
  ]);
  data = signal<IProduct[]>([])

  productService = inject(ProductService)


  ngOnInit(): void {
    this.productService.getAllProducts().pipe().subscribe({
      next: (res: IProduct[]) => {
        this.data.set(res);
      }
    })
  }


  state = signal<TableState>({
    pageIndex: 0,
    pageSize: 5,
    filter: '',
    sortField: null,
    sortDirection: '',
  });



  filteredData = computed(() => {
    let rows = this.data();

    // filtering
    const f = this.state().filter?.toLowerCase();
    if (f)
      rows = rows.filter(r =>
        Object.values(r).some(v => v.toString().toLowerCase().includes(f))
      );

    // sorting
    if (this.state().sortField) {
      rows = [...rows].sort((a: any, b: any) => {
        const field = this.state().sortField!;
        const dir = this.state().sortDirection;

        return dir === 'asc'
          ? a[field] > b[field] ? 1 : -1
          : a[field] < b[field] ? 1 : -1;
      });
    }

    return rows;
  });

  // paginated data
  paginatedData = computed(() => {
    const start = this.state().pageIndex * this.state().pageSize;
    const end = start + this.state().pageSize;
    return this.filteredData().slice(start, end);
  });

  updateState(partial: Partial<TableState>) {
    this.state.update(s => ({ ...s, ...partial }));
  }

  updateStateSort(sort: any) {
    this.state.update(s => ({ ...s, ...sort }));
  }
}
