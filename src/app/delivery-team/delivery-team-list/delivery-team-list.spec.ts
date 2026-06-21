import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeliveryTeamList } from './delivery-team-list';

describe('DeliveryTeamList', () => {
  let component: DeliveryTeamList;
  let fixture: ComponentFixture<DeliveryTeamList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeliveryTeamList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeliveryTeamList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
