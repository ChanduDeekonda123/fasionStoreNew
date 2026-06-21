import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaterialServiceList } from './material-service-list';

describe('MaterialServiceList', () => {
  let component: MaterialServiceList;
  let fixture: ComponentFixture<MaterialServiceList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaterialServiceList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MaterialServiceList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
