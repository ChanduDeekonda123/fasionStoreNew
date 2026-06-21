import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GeoLocationConfirmation } from './geo-location-confirmation';

describe('GeoLocationConfirmation', () => {
  let component: GeoLocationConfirmation;
  let fixture: ComponentFixture<GeoLocationConfirmation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GeoLocationConfirmation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GeoLocationConfirmation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
