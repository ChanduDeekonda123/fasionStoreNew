import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BusinessUnitConfirmation } from './business-unit-confirmation';

describe('BusinessUnitConfirmation', () => {
  let component: BusinessUnitConfirmation;
  let fixture: ComponentFixture<BusinessUnitConfirmation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BusinessUnitConfirmation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BusinessUnitConfirmation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
