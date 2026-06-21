import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaterialTypeConfirmation } from './material-type-confirmation';

describe('MaterialTypeConfirmation', () => {
  let component: MaterialTypeConfirmation;
  let fixture: ComponentFixture<MaterialTypeConfirmation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaterialTypeConfirmation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MaterialTypeConfirmation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
