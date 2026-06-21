import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GroupMasterList } from './group-master-list';

describe('GroupMasterList', () => {
  let component: GroupMasterList;
  let fixture: ComponentFixture<GroupMasterList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GroupMasterList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GroupMasterList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
