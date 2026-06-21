import { Component, computed, Input, signal, Signal, WritableSignal } from '@angular/core';
import { Router } from '@angular/router';
import { actionBtns, actionsKeys, listParams, sellerFields, levelOfPermissions, status, userList_dropDown } from '../../app/user.config';
import { CommonButtons } from "../common-buttons/common-buttons";
import { AccessService } from '../service/access/access-service';
import { FormsApi } from '../shared/forms-api/forms-api';
import { Spinner } from "../spinner/spinner";
import { CommonTable } from '../table/common-table/common-table';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs';
import { CommonDropDown } from "../common-drop-down/common-drop-down";
import dayjs from 'dayjs';
@Component({
  selector: 'app-user-list',
  imports: [CommonTable, Spinner, FormsModule],
  standalone: true,
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList {
  summaryRows = signal<any[]>([]);
  myColumns = signal<any[]>([]);
  actionbtns = signal<any[]>([...actionBtns]);
  currentTab = signal(0);
  selectedRows = signal<any[]>([]);
  allowedActions = signal<string[]>([]);
  recordCounts = signal<any>({});
  isLoading = signal(false);
  permissions = signal<any>([]);
  permissionsHeaders = levelOfPermissions;
  tabIndex = signal<any>([]);
  permissionsRows = signal<any[]>([]);
  showViewWorkFlow = signal(false);
  openRemarksPopup = signal(false);
  statusColor: any = status;
  reason = signal('');
  selectedRange: any;
  rangeFormat: string = 'MM/DD/YYYYY'
  startDate: any;
  @Input() userListDrop: boolean = false;
  @Input() regionDropDown: boolean = false;
  endDate: any;
  showCustomRangeLabel: boolean = true;
  dateFormat: string = "";
  alwaysShowCalendars: boolean = true;
  isInvalidDate(currentDate: dayjs.Dayjs): boolean {
    return currentDate.isAfter(dayjs(), 'day');
  }
  maxDate: dayjs.Dayjs | undefined;
  defaultMaxDate = dayjs('2099-12-31').endOf('day');
  defaultMinDate = dayjs('1976-01-010').startOf('day')
  saveDisabled = computed(() => {
    const p = this.permissions();
    if (p?.approval || p?.readonly) return true;
    if (p?.edit && !p?.canSave) return true;
    if (p?.edit && p?.canSave) return false;
    return false;
  });
  constructor(
    private userService: FormsApi,
    private router: Router,
    private accessSerive: AccessService
  ) { }
  ngOnInit() {
    this.myColumns.set(this.allFields);
    this.loadUserAccess();
    // this.userService.summaryRow = this.summaryRows;
    this.loadPermissionLevel();
  }
  emitRow(event: any) {
    this.router.navigate(['/confirmation']);
    // if (this.currentTab() === 0) {
    //   this.handleAction({
    //     actionType: actionsKeys['edit'],
    //     data: event.row
    //   });
    // } else if (this.currentTab() === 1 || this.currentTab() === 2 || this.currentTab() === 3) {
    //   this.handleAction({
    //     actionType: actionsKeys['view'],
    //     data: event.row
    //   })
    // }
    // const actionType =
    //   this.currentTab() === 0 ? actionsKeys['edit'] : actionsKeys['view']
    // this.handleAction({
    //   actionType,
    //   data: event.row
    // })
    const actionType =
      this.currentTab() === 0 ? actionsKeys['edit'] : actionsKeys['view']
    this.handleAction({
      actionType,
      data: event.row
    })
  }
  loadPermissionLevel() {
    this.userService.levelOfPermissions().subscribe({
      next: (res: any) => {
        if (res?.status === 'success') {
          this.permissionsRows.set(res?.data);
        }
      },
      error(err) {
        console.log("Api error")
      },
    })
  }
  getStatusColor(status: string) {
    const match = this.statusColor.find((s: { header: string; }) => s.header.toLowerCase() === status.toLowerCase());
    return match ? match.color : 'transparent';
  }
  loadUserAccess() {
    this.isLoading.set(true);
    this.userService.getUserAccess().subscribe({
      next: (res: any) => {
        if (res?.status === 'success') {
          this.permissions.set(res.data);
          this.isLoading.set(false);
          this.userService.permissions.set(res?.data);
          const tab = res.data.approval ? 1 : res.data.readonly ? 2 : 0
          this.currentTab.set(tab);
          this.onTabChange(tab);
        }
      },
      error: (err: any) => {
        this.isLoading.set(false);
      }
    })
  }
  getSellerList(index: number) {
    this.isLoading.set(true);
    const reqPayLoad = {
      userId: localStorage.getItem('userId'),
      approvalStatus: listParams[index]
    };
    this.userService.getSellerList(reqPayLoad).subscribe({
      next: (res: any) => {
        if (res?.status === 'success') {
          this.isLoading.set(false);
          this.userService.summaryRow.set(res?.data || []);
          this.summaryRows.set(res.data.map((item: any) => ({
            ...item,
            isSelected: false,
            createDate: item.createdOn ? this.formatDate(item.createdOn) : null
          })));
        } else {
          this.summaryRows.set([]);
        }
      },
      error: () => {
        this.isLoading.set(false);
        this.summaryRows.set([]);
      }
    });
  }
  formatDate = (isoDate: string) => {
    const d = new Date(isoDate);
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const yyyy = d.getFullYear();
    const hh = String(d.getHours()).padStart(2, '0');
    const min = String(d.getMinutes()).padStart(2, '0');
    const ss = String(d.getSeconds()).padStart(2, '0');
    return `${dd}-${mm}-${yyyy} ${hh}:${min}:${ss}`;
  }
  get allFields() {
    return sellerFields.map((f: any) => ({
      field: f.value,
      header: f.label,
      isCheck: f.isCheck,
      width: f.width,
    }));
  }
  createNew() {
    this.userService.setStepperData('sellerDetails', null)
    this.userService.setStepperData('viewMode', actionsKeys['add']);
    this.router.navigate(['/user/general']);
  }
  handleAction(action: any) {
    if (!action) {
      console.log('Invalid action event:', action);
      return;
    }
    const bpCode = action.data?.businessPartnerCode;
    switch (action.actionType) {
      case actionsKeys['edit']:
        this.userService.setStepperData('viewMode', actionsKeys['edit']);
        if (bpCode) {
          this.userService.businessPartnerCode = bpCode;
          localStorage.setItem('businessPartnerCode', bpCode);
          this.router.navigate(['/confirmation']);
        }
        break;
      case actionsKeys['view']:
        this.userService.setStepperData('viewMode', actionsKeys['view']);
        if (bpCode) {
          this.userService.businessPartnerCode = bpCode;
          localStorage.setItem('businessPartnerCode', bpCode);
          this.router.navigate(['/confirmation']);
        }
        break;
      case actionsKeys['delete']:
        if (action.data?._id) {
          this.deleteSeller(action.data._id);
        }
        break;
      case actionsKeys['viewApprovalWorkflow']:
        this.userService.setStepperData('viewMode', actionsKeys['viewApprovalWorkflow']);
        this.showViewWorkFlow.set(true);
        break;
      default:
        break;
    }
  }
  emitedDialogData(data: any) {
    if (data?.option?.toLowerCase() === 'status') {
      this.activeInactiveRecords(data)
    }
  }
  userListDropDowns = userList_dropDown.map(item => ({
    ...item,
    values: computed(() =>
      [...new Set(this.userService.summaryRow().map(x => x[item.key]))]
    )
  }));
  //   dropdowns = USERLIST_DROPDOWN_CONFIG.map(item => ({
  //   ...item,
  //   values: computed(() =>
  //     [...new Set(this.userService.summaryRow().map(x => x[item.key]))]
  //   )
  // }));
  activeInactiveRecords(data: any) {
    const reqPayLoad = {
      businessPartnerCodes: data?.rows?.map((item: any) => item?.businessPartnerCode),
      reason: data?.reason,
      status: data?.status,
      inActiveDate: data?.inActiveDate
    };
    this.userService.sendForApprovel(reqPayLoad).subscribe({
      next: (res: any) => {
        if (res?.status?.toLowerCase() === 'success') {
          this.getSellerList(this.currentTab());
        }
      },
      error: (err: any) => {
        this.isLoading.set(false);
      },
    })
  }
  deleteSeller(id: string) {
    if (!id) return;
    if (!confirm('Are you sure you want to delete this record?')) {
      return;
    }
    this.isLoading.set(true);
    this.userService.deleteSeller(id).subscribe({
      next: (res: any) => {
        if (res?.status === 'success') {
          this.isLoading.set(false);
          this.summaryRows.set(this.summaryRows().filter(row => row._id !== id));
          this.getSellerCount();
        }
      },
      error: (res: any) => {
        this.isLoading.set(false);
        alert('Failed to delete record');
      }
    });
  }
  getSellerCount() {
    const reqPayLoad = {
      userId: localStorage.getItem('userId'),
    };
    this.userService.getSellerCount(reqPayLoad)
      // .pipe(
      //   finalize(() => this.getSellerList(this.currentTab()))
      // )
      .subscribe({
        next: (res: any) => {
          if (res?.status?.toLowerCase() === 'success') {
            this.recordCounts.set(res?.data);
          }
        },
        error(err) {
          console.log("api error");
        }
      })
  }
  onTabChange(index: any) {
    const tabIndex = Number(index);
    const access = this.permissions();
    if (access.approval && tabIndex !== 1) return;
    if (access.readonly && tabIndex !== 2) return;
    this.tabIndex.set(tabIndex);
    this.actionbtns.set(actionBtns.filter((btn: any) => {
      switch (tabIndex) {
        case 0:
          if (btn.text === actionsKeys['edit'] && !access.edit) return false;
          if (btn.text === actionsKeys['delete'] && !access.canDelete) return false;
          return btn.text === actionsKeys['edit'] ||
            btn.text === actionsKeys['delete'] ||
            btn.text === actionsKeys['view'];
        case 1:
          return btn.text === actionsKeys['view'] ||
            btn.text === actionsKeys['viewApprovalWorkflow']
        case 2:
          if (btn.text === actionsKeys['edit'] && !access.edit) return false;
          return btn.text === actionsKeys['edit'] || btn.text === actionsKeys['view'] ||
            btn.text === actionsKeys['viewApprovalWorkflow']
        case 3:
          return btn.text === actionsKeys['view']
        default:
          return false;
      }
    }));
    this.getSellerList(tabIndex);
    this.getSellerCount();
  }
  logOut() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
  closeForm() {
    this.showViewWorkFlow.set(false);
    this.openRemarksPopup.set(false);
  }

  openDilog() {
    this.openRemarksPopup.set(true);
  }

  cancel() {
    this.openRemarksPopup.set(false);
  }

  submit() {
    this.openRemarksPopup.set(false);
    this.reason.set('');
  }
}
