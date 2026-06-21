import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModeOfPaymentConfirmation } from './mode-of-payment-confirmation';

describe('ModeOfPaymentConfirmation', () => {
  let component: ModeOfPaymentConfirmation;
  let fixture: ComponentFixture<ModeOfPaymentConfirmation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModeOfPaymentConfirmation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModeOfPaymentConfirmation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
