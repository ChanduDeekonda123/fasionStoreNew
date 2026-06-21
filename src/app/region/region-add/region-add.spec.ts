import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegionAdd } from './region-add';

describe('RegionAdd', () => {
  let component: RegionAdd;
  let fixture: ComponentFixture<RegionAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegionAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegionAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
