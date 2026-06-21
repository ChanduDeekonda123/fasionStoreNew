import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModeOfTransportAdd } from './mode-of-transport-add';

describe('ModeOfTransportAdd', () => {
  let component: ModeOfTransportAdd;
  let fixture: ComponentFixture<ModeOfTransportAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModeOfTransportAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModeOfTransportAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
