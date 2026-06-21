import { Component, ElementRef, Input, signal, ViewChild, WritableSignal } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from "@angular/forms";
import { Router } from '@angular/router';
import { CommonButtons } from '../common-buttons/common-buttons';
import { FormsApi } from '../shared/forms-api/forms-api';
import { CommonTable } from '../table/common-table/common-table';
import { actionsKeys, addressType, cityData, myColumns } from '../user.config';
import { Spinner } from '../spinner/spinner';
@Component({
  selector: 'app-address-details',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, CommonButtons, CommonTable, Spinner],
  templateUrl: './address-details.html',
  styleUrl: './address-details.css',
})
export class AddressDetails {
[x: string]: any;
  addressForm!: FormGroup;
  cityError = signal(false);
  @Input() rows: any = [];
  isSaved = signal(false);
  addressType = signal(addressType);
  openAddressForm = signal(false);
  cityData = signal([cityData]);
  tableData = signal<any[]>([]);
  mode!: 'edit' | 'add' | 'view';
  addressColumns = signal(myColumns);
  sellerDetails: any;
  isEditMode = signal(false);
  selectedIndex: number | null = null;
  @ViewChild(CommonButtons) commonButtons!: CommonButtons;
  @ViewChild('address') address!: ElementRef;
  isLoading = signal(false);
  constructor(private router: Router, private fb: FormBuilder, private userService: FormsApi) { }
  ngOnInit(): void {
    this.addressForm = this.fb.group({
      addressType: [null, Validators.required],
      businessParther: [null, Validators.required],
      addressA: [null, Validators.required],
      addressB: [null, Validators.required],
      landmark: [null, Validators.required],
      city: [null, Validators.required],
      state: [null, Validators.required],
      country: [null, Validators.required],
      pincode: [null, Validators.required],
      status: [{value:true}],
      isDefault: [false]
    });
    const savedData = this.userService.getStepperData('sellerDetails');
    if (savedData?.addressDetails?.length) {
      this.tableData = savedData.addressDetails;
    }
    this.mode = this.userService.mode;
  }
  updateSellerDetails() {
    if (this.tableData.length === 0) {
      alert('Please add at least one address');
      return;
    }
    this.isLoading.set(true);
    const reqPayLoad: any = {
      userId: localStorage.getItem('userId'),
      businessPartnerCode: this.userService.businessPartnerCode,
      addressDetails: this.tableData,
    };
    if (this.sellerDetails?.approvalStatus?.toLowerCase() === 'a') {
      reqPayLoad.isApprovedRecord = true;
    }
    this.userService.updateSellerDetails(reqPayLoad).subscribe({
      next: (res: any) => {
        if (res?.status === "success") {
          this.isLoading.set(false);
          this.userService.setStepperData('sellerDetails', res?.data);
          this.userService.businessPartnerCode = res?.data?.businessPartnerCode
          this.commonButtons?.focusNextBtn();
          this.isSaved.set(true);
        }
      },
      error: () => {
        this.isLoading.set(false);
      }
    });
  }
  checkDuplicateAndReplaceDefault(newItem: any) {
    let isDuplicate = false;
    this.tableData().forEach((item, index) => {
      if (this.isEditMode() && index === this.selectedIndex) return;
      if (
        item.businessParther === newItem.businessParther && item.addressType === newItem.addressType
      ) {
        isDuplicate = true;
      }
      if (newItem.isDefault && item.addressType === newItem.addressType) {
        item.isDefault = false;
      }
    });
    return isDuplicate;
  }
  openForm() {
    this.addressForm.reset({ isDefault: false, status: false });
    this.isEditMode.set(false);
    this.openAddressForm.set(true);
    setTimeout(() => this.address?.nativeElement?.focus(), 0);
  }
  closeForm() {
    this.openAddressForm.set(false);
  }
  clearForm() {
    this.addressForm.reset({ isDefault: false, status: false });
  }
  editAddress(event: any) {
    this.isEditMode.set(true);
    this.selectedIndex = event.index;
    this.openAddressForm.set(true);
    setTimeout(() => {
      this.addressForm.patchValue(event.row);
      this.address?.nativeElement?.focus();
    }, 0);
  }
  trimInput(field: string) {
    const ctrl = this.addressForm.get(field);
    if (!ctrl) return;
    const value = ctrl.value;
    if (typeof value === 'string') {
      ctrl.setValue(value.trim());
    }
  }
  addItem() {
    if (this.addressForm.invalid) {
      this.addressForm.markAllAsTouched();
      return;
    }
    const newItem = {
      ...this.addressForm.getRawValue(),
      isDefault: !!this.addressForm.get('isDefault')?.value,
      selected: false
    };
    const isDuplicate = this.checkDuplicateAndReplaceDefault(newItem);
    if (isDuplicate) {
      alert("Can not add duplicate records");
      return;
    }
    if (this.isEditMode() && this.selectedIndex !== null) {
      this.tableData().splice(this.selectedIndex, 1, newItem);
    } else {
      this.tableData.set([...this.tableData(), newItem]);
    }
    if (!this.tableData().some(x => x.isDefault)) {
      this.tableData()[0].isDefault = true;
    }
    this.tableData().sort((a, b) => {
      if (a.isDefault && !b.isDefault) return -1;
      if (!a.isDefault && b.isDefault) return 1;
      return 0;
    });
    this.resetFormState();
    this.addressForm.markAsPristine();
    this.addressForm.markAsUntouched();
  }

  resetFormState() {
    this.addressForm.reset({ isDefault: false, status: false });
    this.isEditMode.set(false);
    this.selectedIndex = null;
  }

  autoFillDetails() {
    const city = this.addressForm.get('city')?.value;
    if (!city) {
      this.cityError.set(false);
      this.clearCityDetails();
      return;
    }
    const cityInfo = this.cityData()[city.toLowerCase()];
    if (cityInfo) {
      this.cityError.set(false);
      this.addressForm.patchValue({
        state: cityInfo['state'],
        country: cityInfo['country'],
        pincode: cityInfo['pincode']
      });
    } else {
      this.cityError.set(true);
      this.clearCityDetails();
    }
  }

  clearCityDetails() {
    this.addressForm.patchValue({
      state: '',
      country: '',
      pincode: ''
    });
  }

  focusNext(field: any) {
    field.focus();
  }

  focus(element: any, event?: Event) {
    event?.preventDefault();
    this.focusSave();
  }

  focusSave() {
    this.commonButtons?.focusSaveBtn();
  }

  handleAction(action: any) {
    switch (action) {
      case 'clear': this.Clear(); break;
      case 'save': this.updateSellerDetails(); break;
      case 'next': this.Next(); break;
      case 'back': this.Back(); break;
    }
  }

  Back() {
    this.router.navigate(['/basic']);
  }

  Clear() {
    this.addressForm.reset({ isDefault: false, status: false });
    this.isSaved.set(false);
    this.cityError.set(false);
  }

  Next() {
    if (this.isSaved()) this.router.navigate(['/bank']);
  }
}
