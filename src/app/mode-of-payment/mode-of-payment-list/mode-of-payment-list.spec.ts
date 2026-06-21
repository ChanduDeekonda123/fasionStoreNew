import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModeOfPaymentList } from './mode-of-payment-list';

describe('ModeOfPaymentList', () => {
  let component: ModeOfPaymentList;
  let fixture: ComponentFixture<ModeOfPaymentList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModeOfPaymentList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModeOfPaymentList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
