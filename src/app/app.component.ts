import { Component } from '@angular/core';
import { ProductListComponent } from "./feature/product/components/product-list/product-list.component";
import { DynamicTableContainerComponent } from "./shared/table/components/dynamic-table-container/dynamic-table-container.component";

@Component({
  selector: 'app-root',
  imports: [ProductListComponent, DynamicTableContainerComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'bargheto-task';
}
