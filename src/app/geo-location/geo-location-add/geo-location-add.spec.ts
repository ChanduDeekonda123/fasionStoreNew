import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GeoLocationAdd } from './geo-location-add';

describe('GeoLocationAdd', () => {
  let component: GeoLocationAdd;
  let fixture: ComponentFixture<GeoLocationAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GeoLocationAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GeoLocationAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
