import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CurrencyAdd } from './currency-add';

describe('CurrencyAdd', () => {
  let component: CurrencyAdd;
  let fixture: ComponentFixture<CurrencyAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CurrencyAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CurrencyAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
