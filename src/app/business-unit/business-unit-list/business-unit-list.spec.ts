import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BusinessUnitList } from './business-unit-list';

describe('BusinessUnitList', () => {
  let component: BusinessUnitList;
  let fixture: ComponentFixture<BusinessUnitList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BusinessUnitList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BusinessUnitList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
