import { Component, OnInit, Signal, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FormsApi } from '../../shared/forms-api/forms-api';
import { Spinner } from "../../spinner/spinner";
import { CommonTable } from "../../table/common-table/common-table";
import { getAllUser } from '../../user.config';
import { CommonButtons } from "../../common-buttons/common-buttons";
import { forkJoin, single, timestamp } from 'rxjs';
import { Router } from '@angular/router';
import { CommonModule, JsonPipe } from '@angular/common';
import { AdminDashboard } from "../admin-dashboard/admin-dashboard";
@Component({
  selector: 'app-admin-permissions',
  imports: [CommonTable, Spinner, FormsModule, CommonModule],
  templateUrl: './admin-permissions.html',
  styleUrl: './admin-permissions.css',
})
export class AdminPermissions implements OnInit {
  isLoading = signal(false);
  userData = signal<any[]>([]);
  myColumns = signal(getAllUser);
  dbClick = signal(false);
  showStatusPop = signal(false);
  selectedUser = signal<any>(null);
  permissions = signal(<any[]>[]);
  originalUser = signal<any>(null);
  isDelete = signal(false);
  selectedUsers = signal<any[]>([]);
  history = signal<any[]>([]);
  isSave = signal(false);
  isReadonly = signal(false);
  isEdit = signal(false);
  isApproval = signal(false);
  constructor(
    private userService: FormsApi,
    private Router: Router
  ) { }
  ngOnInit() {
    this.getUser();
    this.loadAllHistory();
  }
  getUser() {
    this.isLoading.set(true);
    this.userService.getUser().subscribe({
      next: (res: any) => {
        this.isLoading.set(false);
        if (res?.status === 'success') {
          this.userData.set(res?.data?.map((item: any) => {
            const lastLogin = item.u_login_info?.pop();
            const cretedOn = item.created_date
            const firstName = item.u_firstname
            const lastName = item.u_lastname
            return {
              ...item,
              lastLoginDate: lastLogin ? this.formatDate(lastLogin.date) : null,
              cretedOnDate: cretedOn ? this.formatDate(cretedOn) : null,
              fullName: firstName + ' ' + lastName,
              isSelected: false
            }
          }));
        } else {
          this.userData.set([]);
        }
      },
      error: (err: any) => {
        this.isLoading.set(false);
      }
    })
  }
  getUserAccess(userId: any) {
    this.isLoading.set(true);
    this.userService.getUserAccess(userId).subscribe({
      next: (res: any) => {
        this.isLoading.set(false);
        if (res?.status === 'success') {
          this.selectedUser.set({ ...res.data });
          this.originalUser.set({ ...res.data });
          // const storedHistory = localStorage.getItem(`userAccessHistory_${userId}`);
          // this.history = storedHistory ? JSON.parse(storedHistory) : [];
        }
      },
      error: () => {
        this.isLoading.set(false);
      }
    });
  }
  updateUserAccesss() {
    if (!this.selectedUser().readonly &&
      !this.selectedUser().approval &&
      !this.selectedUser().edit &&
      !this.selectedUser().canSave &&
      !this.selectedUser().canDelete) {
      alert("Please select at least one permission");
      return;
    }
    this.isLoading.set(true);
    const ids = this.selectedUsers().map(u => u._id);
    const payload = {
      ids: ids.length ? ids : [this.selectedUser()?.userId],
      readonly: this.selectedUser()?.readonly,
      approval: this.selectedUser()?.approval,
      edit: this.selectedUser()?.edit,
      canSave: this.selectedUser()?.canSave,
      canDelete: this.selectedUser()?.canDelete
    };
    this.userService.updateUserAccesss(payload).subscribe({
      next: () => {
        this.isLoading.set(false);
        const storedHistory = localStorage.getItem(`userAccessHistory_${this.selectedUser().userId}`);
        const history = storedHistory ? JSON.parse(storedHistory) : [];
        history.push({
          timestamp: new Date().toISOString(),
          updatedBy: 'Admin',
          previousPermissions: { ...this.originalUser() },
          newPermissions: { ...this.selectedUser() }
        });
        localStorage.setItem(`userAccessHistory_${this.selectedUser().userId}`, JSON.stringify(history));
        this.history.set(history);
        this.originalUser.set({ ...this.selectedUser() });
        this.isLoading.set(false);
        this.showStatusPop.set(false);
        this.selectedUsers.set([]);
        this.getUser();
      },
      error: () => {
        this.isLoading.set(false);
      }
    });
  }
  loadAllHistory() {
    const allHistory: any[] = [];
    Object.keys(localStorage).forEach(key => {
      if (key.startsWith('userAccessHistory_')) {
        const stored = localStorage.getItem(key);
        if (stored) {
          allHistory.push(...JSON.parse(stored));
        }
      }
    });
    allHistory.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
    this.history.set(allHistory);
  }
  onClick(event: any, type: string) {
    event.preventDefault();
    const user = this.selectedUser();
    const next = !user[type];
    if (next) {
      if (user.readonly && type !== 'readonly') {
        alert('Please uncheck Readonly first!.');
        return;
      }
      if (user.approval && type !== 'approval') {
        alert('Please uncheck Approval first!.');
        return;
      }
      if ((type === 'readonly' || type === 'approval') && (user.edit || user.canSave || user.canDelete)) {
        alert('Please uncheck Edit/Save/Delete first!.');
        return;
      }
      switch (type) {
        case 'edit':
          if (user.readonly || user.approval) {
            alert('Cannot select Edit when Readonly or Approval is active');
            return;
          }
          user.canSave = true;
          break;
        case 'canSave':
          if (!user.edit) {
            alert('Please select first edit before save.!');
            return;
          }
          break;
        case 'canDelete':
          if (user.readonly || user.approval) {
            alert("Cannot select Delete when Readonly or Approval is active");
            return;
          }
          break;
        case 'readonly':
          this.isApproval.set(true);
          this.isDelete.set(true);
          this.isSave.set(true);
          this.isEdit.set(true);
          break;
      }
      this.selectedUser.set({
        ...user,
        [type]:true
      });
      return;
    }
    this.selectedUser.set({
      ...user,
      [type]:false
    });
    if (type !== 'readonly' && !user.edit && !user.canDelete && !user.canSave) {
      this.selectedUser.set({
        ...user,
        readonly:true
      });
      return;
    }
  }
  cancelStatusChange() {
    this.showStatusPop.set(false);
  }
  openPopUp(row: any) {
    this.showStatusPop.set(true);
    this.getUserAccess(row?.row?._id);
  }
  adminPopUp(row: any) {
    this.showStatusPop.set(true);
    this.getUserAccess(row?.row?._id);
  }
  addMultiPermissions(selectedusers: any[]) {
    this.selectedUsers.set(selectedusers);
    this.selectedUser.set({
      readonly: false,
      approval: false,
      edit: false,
      canSave: false,
      canDelete: false
    });
    this.showStatusPop.set(true);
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
  logOut() {
    this.Router.navigate(['/login'])
    localStorage.clear();
  }
}
