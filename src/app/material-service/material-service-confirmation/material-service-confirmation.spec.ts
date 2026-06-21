import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaterialServiceConfirmation } from './material-service-confirmation';

describe('MaterialServiceConfirmation', () => {
  let component: MaterialServiceConfirmation;
  let fixture: ComponentFixture<MaterialServiceConfirmation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaterialServiceConfirmation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MaterialServiceConfirmation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
