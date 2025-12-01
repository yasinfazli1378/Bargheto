import { ChangeDetectionStrategy, Component, computed, OnInit, signal } from '@angular/core';

import { DynamicTableContainerComponent } from "../../../../shared/table/components/dynamic-table-container/dynamic-table-container.component";
import { TableColumn, TableFilter, TableState } from '../../../../shared/table/model/dynamic-table.models';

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
export class ProductListComponent  {

  columns = signal<TableColumn[]>([
    { field: 'name', title: 'Name' },
    { field: 'age', title: 'Age', },
    { field: 'city', title: 'City' },
    { field: 'price', title: 'Price' }
  ]);

 cities = ['Tehran', 'Shiraz', 'Mashhad', 'Isfahan', 'Tabriz', 'Qom', 'Kerman'];


data = signal(
  Array.from({ length: 100 }, (_, i) => ({
    name: `User${i + 1}`,
    age: Math.floor(Math.random() * 50) + 18,       // Age 18–67
    city: this.cities[Math.floor(Math.random() * this.cities.length)],
    price: parseFloat((Math.random() * 1000 + 100).toFixed(2)) // Price 100.00–1100.00
  }))
);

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
