import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndustryMasterAdd } from './industry-master-add';

describe('IndustryMasterAdd', () => {
  let component: IndustryMasterAdd;
  let fixture: ComponentFixture<IndustryMasterAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndustryMasterAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndustryMasterAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
