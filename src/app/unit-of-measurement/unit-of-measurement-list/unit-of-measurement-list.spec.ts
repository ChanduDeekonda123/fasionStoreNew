import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnitOfMeasurementList } from './unit-of-measurement-list';

describe('UnitOfMeasurementList', () => {
  let component: UnitOfMeasurementList;
  let fixture: ComponentFixture<UnitOfMeasurementList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UnitOfMeasurementList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UnitOfMeasurementList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
