import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DynamicTablePaginationComponent } from './dynamic-table-pagination.component';

describe('DynamicTablePaginationComponent', () => {
  let component: DynamicTablePaginationComponent;
  let fixture: ComponentFixture<DynamicTablePaginationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DynamicTablePaginationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DynamicTablePaginationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
