import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndustryMasterList } from './industry-master-list';

describe('IndustryMasterList', () => {
  let component: IndustryMasterList;
  let fixture: ComponentFixture<IndustryMasterList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndustryMasterList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndustryMasterList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
