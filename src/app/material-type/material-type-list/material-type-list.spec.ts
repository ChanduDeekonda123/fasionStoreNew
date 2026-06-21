import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaterialTypeList } from './material-type-list';

describe('MaterialTypeList', () => {
  let component: MaterialTypeList;
  let fixture: ComponentFixture<MaterialTypeList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaterialTypeList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MaterialTypeList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
