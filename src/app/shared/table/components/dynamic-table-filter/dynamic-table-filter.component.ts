import { Component, output } from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
@Component({
  selector: 'app-dynamic-table-filter',
  imports: [MatFormFieldModule, MatInputModule],
  templateUrl: './dynamic-table-filter.component.html',
  styleUrl: './dynamic-table-filter.component.scss'
})
export class DynamicTableFilterComponent {

  filterChange = output<string>();

  onFilterInput(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.filterChange.emit(value);
  }

}
