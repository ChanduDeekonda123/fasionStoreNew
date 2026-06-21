import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModeOfTransportConfirmation } from './mode-of-transport-confirmation';

describe('ModeOfTransportConfirmation', () => {
  let component: ModeOfTransportConfirmation;
  let fixture: ComponentFixture<ModeOfTransportConfirmation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModeOfTransportConfirmation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModeOfTransportConfirmation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
