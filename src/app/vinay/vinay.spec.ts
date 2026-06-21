import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Vinay } from './vinay';

describe('Vinay', () => {
  let component: Vinay;
  let fixture: ComponentFixture<Vinay>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Vinay]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Vinay);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
