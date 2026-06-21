import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeliveryTeamAdd } from './delivery-team-add';

describe('DeliveryTeamAdd', () => {
  let component: DeliveryTeamAdd;
  let fixture: ComponentFixture<DeliveryTeamAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeliveryTeamAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeliveryTeamAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
