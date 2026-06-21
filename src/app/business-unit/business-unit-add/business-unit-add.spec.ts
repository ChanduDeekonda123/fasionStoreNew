import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BusinessUnitAdd } from './business-unit-add';

describe('BusinessUnitAdd', () => {
  let component: BusinessUnitAdd;
  let fixture: ComponentFixture<BusinessUnitAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BusinessUnitAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BusinessUnitAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
