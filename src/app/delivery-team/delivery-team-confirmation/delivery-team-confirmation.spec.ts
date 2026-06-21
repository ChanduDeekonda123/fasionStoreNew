import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeliveryTeamConfirmation } from './delivery-team-confirmation';

describe('DeliveryTeamConfirmation', () => {
  let component: DeliveryTeamConfirmation;
  let fixture: ComponentFixture<DeliveryTeamConfirmation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeliveryTeamConfirmation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeliveryTeamConfirmation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
