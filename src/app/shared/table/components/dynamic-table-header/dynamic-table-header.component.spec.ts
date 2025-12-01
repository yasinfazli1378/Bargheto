import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DynamicTableHeaderComponent } from './dynamic-table-header.component';

describe('DynamicTableHeaderComponent', () => {
  let component: DynamicTableHeaderComponent;
  let fixture: ComponentFixture<DynamicTableHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DynamicTableHeaderComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DynamicTableHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
