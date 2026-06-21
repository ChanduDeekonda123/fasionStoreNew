import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndustryMasterConfirmation } from './industry-master-confirmation';

describe('IndustryMasterConfirmation', () => {
  let component: IndustryMasterConfirmation;
  let fixture: ComponentFixture<IndustryMasterConfirmation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndustryMasterConfirmation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndustryMasterConfirmation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
