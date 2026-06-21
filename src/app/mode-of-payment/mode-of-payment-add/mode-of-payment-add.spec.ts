import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModeOfPaymentAdd } from './mode-of-payment-add';

describe('ModeOfPaymentAdd', () => {
  let component: ModeOfPaymentAdd;
  let fixture: ComponentFixture<ModeOfPaymentAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModeOfPaymentAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModeOfPaymentAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
