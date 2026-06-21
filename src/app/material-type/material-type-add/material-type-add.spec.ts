import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaterialTypeAdd } from './material-type-add';

describe('MaterialTypeAdd', () => {
  let component: MaterialTypeAdd;
  let fixture: ComponentFixture<MaterialTypeAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaterialTypeAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MaterialTypeAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
