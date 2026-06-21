import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnitOfMeasurementAdd } from './unit-of-measurement-add';

describe('UnitOfMeasurementAdd', () => {
  let component: UnitOfMeasurementAdd;
  let fixture: ComponentFixture<UnitOfMeasurementAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UnitOfMeasurementAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UnitOfMeasurementAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
