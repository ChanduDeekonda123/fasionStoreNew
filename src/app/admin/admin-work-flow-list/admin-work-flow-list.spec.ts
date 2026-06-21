import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminWorkFlowList } from './admin-work-flow-list';

describe('AdminWorkFlowList', () => {
  let component: AdminWorkFlowList;
  let fixture: ComponentFixture<AdminWorkFlowList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminWorkFlowList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminWorkFlowList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
