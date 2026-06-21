import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaterialServiceAdd } from './material-service-add';

describe('MaterialServiceAdd', () => {
  let component: MaterialServiceAdd;
  let fixture: ComponentFixture<MaterialServiceAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaterialServiceAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MaterialServiceAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
