import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GroupMasterConfirmation } from './group-master-confirmation';

describe('GroupMasterConfirmation', () => {
  let component: GroupMasterConfirmation;
  let fixture: ComponentFixture<GroupMasterConfirmation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GroupMasterConfirmation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GroupMasterConfirmation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
