import { Component, input } from '@angular/core';
import { TableColumn } from '../../model/dynamic-table.models';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-dynamic-table-body',
  imports: [MatTableModule],
  templateUrl: './dynamic-table-body.component.html',
  styleUrl: './dynamic-table-body.component.scss'
})
export class DynamicTableBodyComponent {

  columns = input<TableColumn[]>([]);
  data = input<any[]>([]);
  get displayedColumns() {
    return this.columns().map(c => c.field);
  }
}
