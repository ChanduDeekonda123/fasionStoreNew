import { Component, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute, Route, Router, RouterOutlet } from '@angular/router';
import { MatIcon } from "@angular/material/icon";
import { MatFormFieldModule } from "@angular/material/form-field";
import { CommonTable } from "../../table/common-table/common-table";
import { adminWorkFlow, actionBtns, actionsKeys } from '../../user.config';
import { FormsApi } from '../../shared/forms-api/forms-api';
import { CommonDropDown } from "../../common-drop-down/common-drop-down";
import { UserList } from "../../user-list/user-list";
@Component({
  selector: 'app-admin-work-flow-list',
  imports: [CommonTable],
  templateUrl: './admin-work-flow-list.html',
  styleUrl: './admin-work-flow-list.css',
})
export class AdminWorkFlowList {
  tableData = signal<any[]>([]);
  adminColumns = signal(adminWorkFlow);
  currentTab = signal(0);
  actionbtns = signal([...actionBtns]);
  permissions: any;
  recordCounts = signal(0);
  constructor(
    private userService: FormsApi,
    private route: Router
  ) { }
  ngOnInit() {
    this.loadData();
  }
  loadData() {
    if (this.currentTab() === 0) {
      this.recordCounts.set(this.userService.tableData().length);
      this.tableData.set(this.userService.tableData())
    }
  }
  onTabChange(index: any) {
    this.currentTab.set(Number(index));
    // this.tabIndex = this.currentTab;
    this.actionbtns.set(actionBtns.filter((btn: any) => {
      switch (this.currentTab()) {
        case 0:
          return (
          btn.text === actionsKeys['edit'] ||
            btn.text === actionsKeys['view']
          );
        case 4:
          return btn.text === actionsKeys['view']
        default:
          return false;
      }
    }));
  }
  handleAction(action: any) {

  }
  addWorkFlow() {
    this.route.navigate(['/admin/adminWorkFlow']);
  }
}
