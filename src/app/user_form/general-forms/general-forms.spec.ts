import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GeneralForms } from './general-forms';

describe('GeneralForms', () => {
  let component: GeneralForms;
  let fixture: ComponentFixture<GeneralForms>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GeneralForms]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GeneralForms);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
