import { Component, ElementRef, OnInit, signal, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from "@angular/forms";
import { Router } from '@angular/router';
import { CommonButtons } from '../common-buttons/common-buttons';
import { FormsApi } from '../shared/forms-api/forms-api';
import { Spinner } from "../spinner/spinner";
import { CommonTable } from '../table/common-table/common-table';
import { accountType, bankColumns } from '../user.config';
interface BankItem {
  accountHolderName: string;
  accountNumber: string;
  confirmAccountNumber: string;
  accountType: string;
  bankName: string;
  branchName: string;
  ifscCode: string;
  address: string;
  isDefault: boolean;
}

@Component({
  selector: 'app-bank-details',
  imports: [FormsModule, ReactiveFormsModule, CommonButtons, CommonTable, Spinner],
  templateUrl: './bank-details.html',
  styleUrl: './bank-details.css',
})

export class BankDetails implements OnInit {
  bankForm!: FormGroup;
  accountTypes = signal(accountType);
  sellerDetails = signal<any>({});
  tableData = signal<any[]>([]);
  bankColumns = signal(bankColumns);
  openAddressForm = signal<boolean>(false);
  isSaved = signal(false);
  @ViewChild(CommonButtons) commonButtons!: CommonButtons;
  @ViewChild('bankAccountType') bankAccountType!: ElementRef;
  @ViewChild('accountHolderName') accountHolderName!: ElementRef;
  isLoading = signal(false);
  mode!: 'add' | 'edit' | 'view';
  constructor(
    private fb: FormBuilder,
    private userService: FormsApi,
    private router: Router
  ) { }
  ngOnInit(): void {
    this.bankForm = this.fb.group({
      accountHolderName: [null, Validators.required],
      accountNumber: [
        null,
        [Validators.required, Validators.pattern(/^[0-9]{8,15}$/)]
      ],
      confirmAccountNumber: [
        null,
        [Validators.required, Validators.pattern(/^[0-9]{8,15}$/)
        ]
      ],
      accountType: ['', Validators.required],
      bankName: [null, Validators.required],
      branchName: [null, Validators.required],
      ifscCode: [null, [
        Validators.required,
        Validators.pattern(/^[A-Z]{4}0[A-Z0-9]{6}$/)
      ]],
      address: [null, Validators.required],
      isDefault: [null],
    });
    this.bankForm.get('confirmAccountNumber')?.valueChanges.subscribe(() => {
      this.chechAccountMatch();
    });
    this.bankForm.get('accountNumber')?.valueChanges.subscribe(() => {
      this.chechAccountMatch();
    });
    const savedData = this.userService.getStepperData('sellerDetails');
    if (savedData?.bankDetails) {
      this.tableData = savedData?.bankDetails;
    }
    this.mode = this.userService.mode;
    const status = savedData?.approvalStatus;
  }

  addItem() {
    const newItem: BankItem = this.bankForm.getRawValue();
    if (this.bankForm.invalid) {
      this.bankForm.markAllAsTouched();
      return;
    }
    if (newItem.isDefault) {
      this.tableData().forEach((item: BankItem) => (item.isDefault = false));
    }
    this.tableData.set([...this.tableData(), newItem]);
    this.tableData().sort((a, b) => {
      if (a.isDefault && !b.isDefault) return -1;
      if (!a.isDefault && b.isDefault) return 1;
      return 0;
    });
    this.openAddressForm.set(false);
    this.bankForm.reset();
  }
  updateSellerDetails() {
    if (this.tableData.length === 0) {
      alert("Please enter valid creditals")
      return;
    }
    this.isLoading.set(true);
    const reqPayLoad: any = {
      userId: localStorage.getItem('userId'),
      businessPartnerCode: this.userService.businessPartnerCode,
      bankDetails: this.tableData,
    };
    if (this.sellerDetails()?.approvalStatus?.toLowerCase() === 'a') {
      reqPayLoad.isApprovedRecord = true;
    }
    this.userService.updateSellerDetails(reqPayLoad).subscribe({
      next: (res: any) => {
        if (res?.status === 'success') {
          this.isLoading.set(false);
          this.userService.setStepperData('sellerDetails', res?.data);
          this.userService.businessPartnerCode = res?.data?.businessPartnerCode
          this.commonButtons?.focusNextBtn();
          this.isSaved.set(true);
        }
      },
      error: (err: any) => {
        this.isLoading.set(false);
      }
    });
  }
  onHandleAction(action: any) {
    switch (action) {
      case 'clear':
        this.Clear();
        break;
      case 'save':
        this.updateSellerDetails();
        break;
      case 'next':
        this.Next();
        break;
      case 'back':
        this.Back();
        break;
    }
  }
  openForm() {
    this.openAddressForm.set(true);
    setTimeout(() => {
      this.accountHolderName.nativeElement.focus();
    }, 0)
  }
  closeForm() {
    this.openAddressForm.set(false);
  }
  clearForm() {
    this.bankForm.reset();
  }
  // ngAfterViewInit() {
  //   setTimeout(() => {
  //     this.accountHolderName.nativeElement.focus();
  //   }, 0)
  // }
  openSelect() {
    this.bankAccountType.nativeElement.click();
  }
  focusNext(field: any) {
    field.focus();
  }
  trimInput(fieldName: string) {
    const ctrl = this.bankForm.get(fieldName);
    if (ctrl && typeof ctrl.value === 'string') {
      ctrl.setValue(ctrl.value.trim().toLowerCase());
    }
  }
  focus(element: any, event: any) {
    event?.preventDefault();
    this.focusSave();
  }
  focusSave() {
    this.commonButtons?.focusSaveBtn();
  }
  isInvalid(name: string) {
    const ctrl = this.bankForm.get(name);
    return ctrl?.invalid && (ctrl.touched || ctrl.dirty);
  }
  // matchAccountNumbers(group: FormGroup) {
  //   const acc = group.get('accountNumber')?.value;
  //   const confirm = group.get('confirmAccountNumber')?.value;
  //   const confirmControl = group.get('confirmAccountNumber');
  //   if (!confirmControl) return null;
  //   let errors = confirmControl.errors || {};
  //   if (acc !== confirm) {
  //     errors['mismatch'] = true;
  //   } else {
  //     delete errors['mismatch'];
  //   }
  //   confirmControl.setErrors(Object.keys(errors).length ? errors : null);
  //   return null;
  // }
  chechAccountMatch() {
    const account = this.bankForm.get('accountNumber')?.value;
    const confirm = this.bankForm.get('confirmAccountNumber')?.value;
    if (!confirm) return;
    if (account !== confirm) {
      this.bankForm.get('confirmAccountNumber')?.setErrors({ mismatch: true });
    } else {
      this.bankForm.get('confirmAccountNumber')?.setErrors(null);
    }
  }
  // accountMatch(control: AbstractControl) {
  //   const account = control.get('accountNumber')?.value;
  //   const confirm = control.get('confirmAccountNumber')?.value;

  //   if (!account || !confirm) {
  //     return null;
  //   }
  //   return account === confirm ? null : { mismatch: true };
  // }
  numberOnly(event: any, name: string) {
    const value = event.target.value.replace(/[^0-9]/g, '');
    const trimmed = value.substring(0, 15);
    this.bankForm.get(name)?.setValue(trimmed);
  }
  bankIfsc(event: any) {
    const upper = event.target.value.toUpperCase();
    this.bankForm.patchValue({ ifscCode: upper }, { emitEvent: false });
  }
  Clear() {
    this.bankForm.reset();
    // this.ngAfterViewInit();
  }
  Back() {
    this.router.navigate(['/address']);
  }
  Next() {
    if (this.isSaved()) this.router.navigate(['/confirmation']);
  }
}
