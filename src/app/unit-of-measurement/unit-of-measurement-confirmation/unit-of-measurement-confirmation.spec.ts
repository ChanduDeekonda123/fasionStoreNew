import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnitOfMeasurementConfirmation } from './unit-of-measurement-confirmation';

describe('UnitOfMeasurementConfirmation', () => {
  let component: UnitOfMeasurementConfirmation;
  let fixture: ComponentFixture<UnitOfMeasurementConfirmation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UnitOfMeasurementConfirmation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UnitOfMeasurementConfirmation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
