import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GeoLocationList } from './geo-location-list';

describe('GeoLocationList', () => {
  let component: GeoLocationList;
  let fixture: ComponentFixture<GeoLocationList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GeoLocationList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GeoLocationList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
