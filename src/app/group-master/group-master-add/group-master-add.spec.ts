import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GroupMasterAdd } from './group-master-add';

describe('GroupMasterAdd', () => {
  let component: GroupMasterAdd;
  let fixture: ComponentFixture<GroupMasterAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GroupMasterAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GroupMasterAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
