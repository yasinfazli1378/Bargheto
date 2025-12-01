import { Routes } from '@angular/router';

export const routes: Routes = [
      {
    path: '',
    loadComponent: () =>
      import('./feature/home/home/home.component').then(
        m => m.HomeComponent
      ),
  },
    {
    path: 'products',
    loadComponent: () =>
      import('./feature/product/components/product-list/product-list.component').then(
        m => m.ProductListComponent
      ),
  }

];
