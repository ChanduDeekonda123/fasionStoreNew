import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommonDropDown } from './common-drop-down';

describe('CommonDropDown', () => {
  let component: CommonDropDown;
  let fixture: ComponentFixture<CommonDropDown>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonDropDown]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommonDropDown);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
