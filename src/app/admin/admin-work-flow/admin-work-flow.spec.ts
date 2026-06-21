import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminWorkFlow } from './admin-work-flow';

describe('AdminWorkFlow', () => {
  let component: AdminWorkFlow;
  let fixture: ComponentFixture<AdminWorkFlow>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminWorkFlow]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminWorkFlow);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
