import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModeOfTransportList } from './mode-of-transport-list';

describe('ModeOfTransportList', () => {
  let component: ModeOfTransportList;
  let fixture: ComponentFixture<ModeOfTransportList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModeOfTransportList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModeOfTransportList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
