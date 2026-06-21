import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { Router } from '@angular/router';
import { CommonButtons } from "../common-buttons/common-buttons";
import { FormsApi } from '../shared/forms-api/forms-api';
import { Spinner } from "../spinner/spinner";
import { CommonTable } from "../table/common-table/common-table";
import { actionsKeys, bankColumns, myColumns } from "../user.config";
@Component({
  selector: 'app-confirmation',
  imports: [CommonTable, CommonButtons, Spinner],
  templateUrl: './confirmation.html',
  styleUrl: './confirmation.css',
})
export class Confirmation implements OnInit {
  addressColumn = signal(myColumns);
  bankColumn = signal(bankColumns);
  sellerDetails: any;
  isViewMode: boolean = false;
  generalDetails: any = {};
  addressDetails = signal<any[]>([]);
  bankDetails = signal<any[]>([]);
  businessPartnerCode: any;
  mode!: 'add' | 'edit' | 'view';
  confirmation = true;
  isLoading: boolean = false;
  constructor(
    private userService: FormsApi,
    private router: Router
  ) { }
  ngOnInit() {
    this.businessPartnerCode = this.userService.businessPartnerCode || '';
    if (this.businessPartnerCode) {
      this.getSellerDetails();
    }
    const mode = this.userService.getStepperData('viewMode') || 'add';
    this.isViewMode = mode === actionsKeys['view'];
    this.mode = this.userService.mode;
  }
  getSellerDetails() {
    this.isLoading = true;
    const reqPayLoad = {
      businessPartnerCode: this.userService.businessPartnerCode
    };
    this.userService.getSellerByCode(reqPayLoad).subscribe({
      next: (res: any) => {
        if (res?.status === 'success') {
          this.isLoading = false;
          this.userService.setStepperData('sellerDetails', res?.data);
          this.userService.businessPartnerCode = (res?.data.businessPartnerCode);
          this.sellerDetails = (res?.data);
          this.addressDetails.set(this.sellerDetails()?.addressDetails);
          this.bankDetails.set(this.sellerDetails()?.bankDetails);
        }
      },
      error: (err: any) => {
        this.isLoading = false;
      },
    })
  }
  navigateTo(control: any) {
    this.router.navigate([`${control}`]);
  }
  handaleBtns(action: any) {
    switch (action) {
      case 'back':
        this.Back();
        break;
      case 'approvel':
        this.sendForApprovel();
        break;
    }
  }
  sendForApprovel() {
    this.isLoading = true;
    const reqPayLoad = {
      businessPartnerCodes: [this.userService.businessPartnerCode]
    };
    this.userService.sendForApprovel(reqPayLoad).subscribe({
      next: (res: any) => {
        if (res?.status === 'success') {
          this.isLoading = false;
          this.router.navigate(['/userList']);
        }
      },
      error: (err: any) => {
        this.isLoading = false;
        console.log('api error');
      },
    })
  }
  Back() {
    this.router.navigate(['/bank']);
  }
}
