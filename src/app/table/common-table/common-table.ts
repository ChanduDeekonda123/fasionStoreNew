import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AccessService } from '../../service/access/access-service';
import { FormsApi } from '../../shared/forms-api/forms-api';
import { Spinner } from "../../spinner/spinner";
import { addressType } from '../../user.config';
import { CommonDropDown } from "../../common-drop-down/common-drop-down";
@Component({
  selector: 'app-common-table',
  standalone: true,
  imports: [CommonModule, FormsModule, Spinner, CommonDropDown],
  templateUrl: './common-table.html',
  styleUrls: ['./common-table.css']
})
export class CommonTable implements OnChanges {
  @Input() columns: any[] = [];
  @Input() rows: any[] = [];
  @Input() actionbtns: any[] = [];
  @Input() recordCounts: any;
  @Output() tabChange = new EventEmitter<number>();
  @Input() commonUserList: boolean = false;
  @Input() dropDownValues: any;
  showAdd = false;
  showDelete = false;
  showToggle = false;
  showBack = false;
  showStatus = false;
  bank = false;
  address = false;
  showSearch = false;
  showCheckBox = true;
  userList = false;
  showTabs = false;
  showActions = false;
  showPermissions = false;
  showFooter = false;
  @Input() mode!: 'address' | 'bank' | 'userList' | 'confirm' | 'admin' | 'adminWorkFlow'
    | 'adminMasterList' | 'commonMaster' | 'regionAdd' | 'modeOfPayment' | 'currencyAdd' | 'modeOfPaymentAdd';
  @Output() onAdd = new EventEmitter<any>;
  @Output() rowSelected = new EventEmitter<any>();
  @Output() onCreate = new EventEmitter<any>();
  @Output() emitAction = new EventEmitter<any>();
  @Output() rowDbClick = new EventEmitter<any>();
  @Output() sendForApprove = new EventEmitter<any>();
  @Input() permissions: any;
  @Output() adminToggleClick = new EventEmitter<any>();
  @Output() multiAdd = new EventEmitter<any>();
  searchText = '';
  selectedRows: any = [];
  openMenuIndex: any = '';
  userListPopUp: boolean = false;
  showPopup = false;
  showBtns: boolean = false;
  @Input() currentTab: any;
  selectedActionRow: any;
  tempSelectedFields: { [key: string]: boolean } = {};
  visibleFields: any = {};
  allowedActions: string[] = [];
  selectedStatus: any = 'Active';
  showStatusPopup: boolean = false;
  adminAccess: boolean = false;
  isLoading: boolean = false;
  reason: any = '';
  filteredRow: any;
  showpop = false;
  inActiveDate: any = '';
  minInactiveDate: any;
  dropDowns: boolean = false;
  isSelectAll: any;
  showDropDown: boolean = false;
  constructor(private router: Router, private userService: FormsApi, private accessSerive: AccessService) { }
  ngOnInit() {
    this.initVisibleFields();
    switch (this.mode) {
      case 'admin':
        this.showFooter = false;
        this.dropDowns = false;
        this.showAdd = false;
        this.showDelete = false;
        this.showToggle = true;
        this.showActions = true;
        this.showPermissions = false;
        this.showBack = false;
        break;
      case 'address':
        this.dropDowns = false;
        this.showAdd = true;
        this.showTabs = false;
        this.showToggle = false;
        this.showActions = false;
        this.showFooter = false;
        this.showDelete = true;
        this.address = true;
        this.showStatus = true;
        this.showBack = false;
        this.showCheckBox = true;
        break;
      case 'bank':
        this.dropDowns = false;
        this.showAdd = true;
        this.showToggle = false;
        this.showActions = false;
        this.showTabs = false;
        this.showFooter = false;
        this.showDelete = false;
        this.bank = true;
        this.showStatus = false;
        this.showBack = true;
        this.showCheckBox = true;
        break;
      case 'userList':
        this.dropDowns = true;
        this.showAdd = false;
        this.showToggle = true;
        this.showActions = true;
        this.showFooter = false;
        this.showpop = true;
        this.showDelete = false;
        this.showSearch = true
        this.showDropDown = true;
        this.showTabs = true;
        this.userList = true;
        this.showStatus = true;
        this.showBack = false;
        this.showCheckBox = true;
        break;
      case 'confirm':
        this.showAdd = false;
        this.showToggle = false;
        this.dropDowns = false;
        this.showSearch = false;
        this.showActions = false;
        this.showFooter = false;
        this.showAdd = false;
        this.showDelete = false;
        this.bank = false;
        this.showStatus = false;
        this.showBack = true;
        this.showCheckBox = false;
        break;
      case 'adminWorkFlow':
        this.showAdd = true;
        this.showBack = false;
        this.showFooter = false;
        this.dropDowns = false;
        this.showStatus = true;
        break;
      case 'adminMasterList':
        this.showAdd = false;
        this.showTabs = true;
        this.showSearch = true;
        this.dropDowns = false;
        this.showBack = false;
        this.showBtns = true;
        this.showToggle = true;
        this.showActions = true;
        this.showFooter = false;
        this.showStatus = true;
        break;
      case 'commonMaster':
        this.dropDowns = true;
        this.showAdd = false;
        this.showToggle = true;
        this.showActions = true;
        this.showFooter = false;
        this.showpop = true;
        this.showDelete = false;
        this.showSearch = true
        this.showDropDown = true;
        this.showTabs = true;
        this.userList = true;
        this.showStatus = true;
        this.showBack = false;
        this.showCheckBox = true;
        break;
      case 'regionAdd':
        this.showStatus = true;
        this.showAdd = true;
        this.showFooter = false;
        break;
      case 'currencyAdd':
        this.showStatus = true;
        this.showAdd = true;
        this.showFooter = false;
        break;
      case 'modeOfPaymentAdd':
        this.showStatus = true;
        this.showAdd = true;
        this.showFooter = false;
    }
    const today = new Date();
    this.minInactiveDate = today.toISOString().split('T')[0];
    // this.filteredRow = this.userService.filteredRow();
  }
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['currentTab']) {
      this.openMenuIndex = null;
      this.rows.forEach(row => row.isSelected = false);
      this.showFooter = false;
      this.allowedActions = [];
      this.showDelete = false;
      this.selectedRows = [];
    }
  }
  adminAction(row: any, index: any) {
    const actualIndex = this.rows.indexOf(row);
    this.adminToggleClick.emit({ row, index: actualIndex });
    this.openMenuIndex = null;
  }
  addPermissions() {
    const selected = this.rows.filter(r => r.isSelected);
    this.multiAdd.emit(selected);
  }
  initVisibleFields() {
    this.visibleFields = {};
    this.columns.forEach((c: any) => {
      this.visibleFields[c.field] = c.isCheck ?? true;
    });
  }
  get filteredRows() {
    const term = (this.searchText ?? '').toLowerCase();
    const f = this.userService.filterDropDown();
    return this.rows.filter(row => {
      const rowDate = new Date(row.createdOn)
      return (
        JSON.stringify(row).toLowerCase()?.includes(term)
        && (!f.businessPartner?.length || f.businessPartner.includes(row.businessPartner))
        && (!f.storeName?.length || f.storeName.includes(row.storeName))
        && (!f.status?.length || f.status.includes(row.status))
        && (!f.createdOn?.length ||
          (rowDate >= new Date(f.createdOn[0]) &&
            rowDate <= new Date(f.createdOn[1])))
      )
    });
  }
  action(actionType: string, selectedData: any) {
    this.emitAction.emit({
      actionType,
      data: selectedData
    });
  }
  onTabChanges(index: number) {
    this.currentTab = index;
    this.tabChange.emit(index);
  }
  toggleSelectAll() {
    this.rows.forEach(row => { row.isSelected = this.isSelectAll })
    this.updateFooterActions();
  }
  toggleSelectRow(selectedRow: any) {
    this.selectedRows = this.rows.filter(row => row.isSelected);
    this.updateFooterActions();
  }
  openForm() {
    this.onAdd.emit()
  }
  getColSpan(): number {
    let colCount = this.columns.length;
    if (this.showCheckBox) colCount += 1;
    if (this.showStatus) colCount += 1;
    if (this.showActions) colCount += 1;
    return colCount + 1;
  }
  updateFooterActions() {
    const selected = this.rows.filter(r => r.isSelected);
    this.showFooter = selected.length > 0;
    if (this.mode === 'address' && selected.length > 0) {
      this.showDelete = true;
      this.allowedActions = ['Delete'];
      return;
    }
    if (this.mode === 'adminMasterList' && selected.length > 0) {
      this.showDelete = true;
      this.allowedActions = ['Delete'];
      return;
    }
    if (this.mode === 'adminWorkFlow' && selected.length > 0) {
      this.showDelete = true;
      this.allowedActions = ['Delete'];
      return;
    }
    if (this.mode === 'regionAdd' && selected.length > 0) {
      this.showDelete = true;
      this.allowedActions = ['Delete'];
      return;
    }
    if (this.mode === 'currencyAdd' && selected.length > 0) {
      this.showDelete = true;
      this.allowedActions = ['Delete'];
      return;
    }
    if (this.mode === 'admin' && selected.length > 0) {
      this.showFooter = true;
      this.showPermissions = true;
      this.allowedActions = ['Delete']
      return;
    }
    this.allowedActions = [];
    this.showDelete = false;
    if (!this.showFooter) return;
    if (this.currentTab === 0) {
      this.showDelete = true;
      this.allowedActions = ['Delete'];
      return;
    }
    if (this.currentTab === 1) {
      this.showFooter = false;
    }
    if (this.currentTab === 2) {
      // const allActive = selected.every(r => r.status === true);
      // const allInactive = selected.every(r => r.status === false);
      if (selected[0]?.status) {
        this.allowedActions.push('Inactive');
        this.selectedStatus = 'Inactive';
      } else if (!selected[0]?.status) {
        this.allowedActions.push('Active');
        this.selectedStatus = 'Active';
      } else {
        this.allowedActions = [];
        this.selectedStatus = null;
      }
    }
    if (this.currentTab === 3) {
      this.showFooter = false;
    }
  }
  cancelStatusChange() {
    this.showStatusPopup = false;
    this.reason = '';
  }
  disabledApprovalOrDelete() {
    const p = this.userService.permissions();
    if (['userList', 'address', 'bank'].includes(this.mode)) {
      if (p?.approval || p?.readonly) {
        return false;
      }
      if (p?.canDelete) {
        return false;
      } else {
        return false;
      }
    }
    return false;
  }
  openPopupForApprovel() {
    if (!this.selectedStatus) return;
    this.showStatusPopup = true;
    this.userListPopUp = true;
    this.showFooter = false;
  }
  sendForApprovel() {
    if (!this.selectedStatus) return;
    this.isLoading = true;
    const makeActive = this.selectedStatus === 'Active';
    const emitData = {
      option: this.currentTab === 2 ? 'status' : 'aprrove',
      rows: this.selectedRows,
      reason: this.reason,
      status: makeActive,
      inActiveDate: makeActive ? null : this.inActiveDate
    }
    this.sendForApprove.emit(emitData);
    this.reason = '';
    this.inActiveDate = '';
    this.isLoading = false;
    this.showStatusPopup = false;
    this.userListPopUp = false;
    this.selectedRows = [];
    this.reason = '';
  }
  canClickTab(index: number) {
    if (this.mode === 'adminMasterList' || this.mode === 'commonMaster') {
      return true;
    }
    if (!this.permissions) {
      return false;
    }
    if (this.permissions.approval) {
      return index === 1;
    }
    // if (this.permissions.onSave || this.permissions.edit || this.permissions.delete) {
    //   return index !== 1;
    // }
    if (this.permissions.readonly) {
      return index === 2;
    }
    return true;
  }
  deleteSelected() {
    // this.isLoading = true;
    if (!confirm("Delete selected rows?")) return;
    const selected = this.rows.filter(row => row.isSelected);
    selected.forEach(row => {
      this.userService.deleteSeller(row._id).subscribe(() => {
        this.rows = this.rows.filter(r => r._id !== row._id);
        // this.isLoading = false;
      });
    });
    this.showFooter = false;
    this.selectedRows = [];
  }
  // emitSelection() {
  //   const selected = this.rows.filter(r => r.isSelected);
  //   this.rowSelected.emit(selected);
  // }
  onRowDoubleClick(row: any, index: number) {
    const actualIndex = this.rows.indexOf(row);
    this.rowDbClick.emit({ row, index: actualIndex });
  }
  // deleteRow(index: number) {
  //   this.isLoading = true;
  //   const id = this.filteredRows[index]._id;
  //   if (!id) return;
  //   if (!confirm("Are you sure want to delete this entry..?")) return;
  //   this.userService.deleteSeller(id).subscribe({
  //     next: (res: any) => {
  //       if (res?.status === 'success') {
  //         this.isLoading = false;
  //         this.rows = this.rows.filter(r => r._id !== id);
  //         this.showFooter = false;
  //         this.selectedRows = [];
  //         this.isLoading = false;
  //       }
  //     },
  //     error:(err)=> {
  //       this.isLoading = false;
  //     },
  //   });
  // }
  selectRow(row: any, index: number) {
    this.selectedActionRow = row;
    this.openMenuIndex = this.openMenuIndex === index ? null : index;
    this.showBtns = true;
  }
  Back() {
    this.router.navigate(['./general']);
  }
  openPopup() {
    this.tempSelectedFields = { ...this.visibleFields };
    this.showPopup = !this.showPopup;
  }
  applyFields() {
    this.visibleFields = { ...this.tempSelectedFields };
    this.showPopup = false;
  }
  toggleSearch() {
    this.showSearch = !this.showSearch;
  }
  addButton() {
    this.showAdd = true;
  }
  closePopup() {
    this.showPopup = false;
  }
}
