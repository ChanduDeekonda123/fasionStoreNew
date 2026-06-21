import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegionConfirmation } from './region-confirmation';

describe('RegionConfirmation', () => {
  let component: RegionConfirmation;
  let fixture: ComponentFixture<RegionConfirmation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegionConfirmation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegionConfirmation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
