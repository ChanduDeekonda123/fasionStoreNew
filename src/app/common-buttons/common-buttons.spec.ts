import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommonButtons } from './common-buttons';

describe('CommonButtons', () => {
  let component: CommonButtons;
  let fixture: ComponentFixture<CommonButtons>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonButtons]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommonButtons);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
