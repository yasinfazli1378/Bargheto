import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { map, shareReplay } from 'rxjs/operators';
import { ProductService } from '../../service/product.service';
import { IProduct } from '../../model/product.model';
import { DynamicTableContainerComponent } from '../../../../shared/table/components/dynamic-table-container/dynamic-table-container.component';
import { TableColumn, TableState } from '../../../../shared/table/model/dynamic-table.models';
import { toSignal } from '@angular/core/rxjs-interop';
import { ThemeService } from '../../../../core/service/theme.service';
import { MatDialog } from '@angular/material/dialog';
import { ProductDetailComponent } from '../product-detail/product-detail.component';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [DynamicTableContainerComponent],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductListComponent {

  columns = signal<TableColumn[]>([
    { field: 'Id', title: 'Id' , type: 'text'},
    { field: 'name', title: 'name', type: 'text' },
    { field: 'city', title: 'city', type: 'text' },
    { field: 'price', title: 'price', type: 'number' },
    { field: 'category', title: 'category', type: 'tag' },
  ]);

  state = signal<TableState>({
    pageIndex: 0,
    pageSize: 5,
    filter: '',
    sortField: null,
    sortDirection: '',
  });

 
  themeService = inject(ThemeService);
  private productService = inject(ProductService);
  private dialog = inject(MatDialog)

  private data$ = this.productService.getAllProducts().pipe(shareReplay(1));
  data = toSignal<IProduct[], IProduct[]>(this.data$, { initialValue: [] });

  filteredData = computed(() => {
    let rows = this.data();
    const f = this.state().filter?.toLowerCase();
    if (f) {
      rows = rows.filter(r =>
        Object.values(r).some(v => v?.toString().toLowerCase().includes(f))
      );
    }

    if (this.state().sortField) {
      rows = [...rows].sort((a: any, b: any) => {
        const field = this.state().sortField!;
        const dir = this.state().sortDirection;
        return dir === 'asc' ? (a[field] > b[field] ? 1 : -1) : (a[field] < b[field] ? 1 : -1);
      });
    }

    return rows;
  });

  paginatedData = computed(() => {
    const start = this.state().pageIndex * this.state().pageSize;
    const end = start + this.state().pageSize;
    return this.filteredData().slice(start, end);
  });

  updateState(partial: Partial<TableState>) {
    this.state.update(s => ({ ...s, ...partial }));
  }

  updateStateSort(sort:any) {
    this.state.update(s => ({ ...s, ...sort }));
  }
   toggle() {
    this.themeService.toggleTheme();
  }

  openDetails(detail:IProduct){
    this.dialog.open(ProductDetailComponent, {
      width: '70dvw',
      disableClose: false,
      data: { product: detail }
    })
  }
}
