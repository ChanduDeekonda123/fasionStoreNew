import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CurrencyConfirmation } from './currency-confirmation';

describe('CurrencyConfirmation', () => {
  let component: CurrencyConfirmation;
  let fixture: ComponentFixture<CurrencyConfirmation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CurrencyConfirmation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CurrencyConfirmation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
