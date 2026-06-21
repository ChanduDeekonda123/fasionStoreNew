import { Component, ElementRef, QueryList, signal, ViewChild, ViewChildren } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
// import { SavedDetails } from "../../shared/saved-details/saved-details";
import { CommonButtons } from '../../common-buttons/common-buttons';
import { FromData } from '../../service/from-data';
import { FormsApi } from '../../shared/forms-api/forms-api';
import { Spinner } from "../../spinner/spinner";
import { basicField } from '../../user.config';
interface UpdateSellerPayload {
  userId: string | null;
  businessPartnerCode: any;
  basicDetails: any;
  isApprovedRecord?: boolean;   // <--- add optional property
}
@Component({
  selector: 'app-basic',
  imports: [FormsModule, ReactiveFormsModule, CommonButtons, Spinner],
  templateUrl: './basic.html',
  styleUrl: './basic.css',
})
export class basic {
  basicFields = signal([basicField])
  basicForm!: FormGroup;
  submittedData = signal<any>({});
  showSubmittedData = signal(false);
  isSaved = signal(false);
  counter: number = 1;
  codeGenerated = signal(false);
  cityRequired = signal(false);
  @ViewChild('storeName') storeName!: ElementRef;
  @ViewChild('next') next!: ElementRef;
  @ViewChildren(CommonButtons) commonButtons!: QueryList<CommonButtons>;
  cityError = signal(false);
  showFinalSummary = signal(false);
  sellerDetails = signal<any>({});
  mode!: 'add' | 'edit' | 'view';
  isLoading = signal(false);
  data = signal<any[]>([]);
  constructor(
    private fb: FormBuilder,
    private router: Router,
    private fromService: FromData,
    private userService: FormsApi
  ) { }
  ngOnInit() {
    this.basicForm = this.fb.group({
      gstNumber: [null, [Validators.required, Validators.pattern(/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/)]],
      storeName: [null, Validators.required],
      brandName: [null, Validators.required],
      salesRating: [null, [
        Validators.required,
        Validators.min(0),
        Validators.max(10)
      ]],
      paymentRating: [null, [
        Validators.required,
        Validators.min(0),
        Validators.max(10)
      ]],
      transitDays: [null, Validators.required],
      balance: [null, Validators.required],
      overDuebalance: [null, Validators.required],
      remarks: [null, Validators.required]
    });
    const savedData = this.userService.getStepperData('sellerDetails');
    if (savedData?.basicDetails) {
      this.basicForm.patchValue(savedData?.basicDetails);
      this.isSaved.set(true);
    }
    this.mode = this.userService.mode;
    const status = savedData?.approvalStatus;
    // this.basicForm.get('salesRating')?.valueChanges.pipe(startWith(this.basicForm.get('salesRating')?.value)).subscribe(value=>)
    // this.basicForm.get('salesRating')?.valueChanges.subscribe(value => {
    //   const num = Number(value);
    //   if (!value || num === 0) {
    //     this.basicForm.get('paymentRating')?.disable();
    //     this.basicForm.get('paymentRating')?.patchValue('');
    //   } else {
    //     this.basicForm.get('paymentRating')?.enable();
    // //   }
    // });
  }
  trimInput(fieldName: string) {
    const ctrl = this.basicForm.get(fieldName);
    if (ctrl && typeof ctrl.value === 'string') {
      ctrl.setValue(ctrl.value.trim().toLowerCase());
    }
  }
  focusNextBtns(element: any) {
    setTimeout(() => {
      element.focus();
    }, 10)
  }
  focus(element: any, event: Event) {
    event?.preventDefault();
    this.commonButtons.forEach((item: any) => {
      item?.focusSaveBtn()
    })
  }
  // focusSave() {
  //   this.commonButtons?.focusSaveBtn();
  // }
  focusNext(field: any) {
    field.focus();
  }
  ngAfterViewInit() {
    setTimeout(() => {
      this.storeName.nativeElement.focus();
    }, 0);
  }
  textConvert(fieldName: string) {
    const ctrl = this.basicForm.get(fieldName);
    if (!ctrl) return;
    let value = ctrl.value || "";
    value = value.toUpperCase().trimStart();
    ctrl.setValue(value, { emitEvent: false });
    ctrl.updateValueAndValidity();
  }
  updateSellerDetails() {
    this.basicForm.markAllAsTouched();
    if (this.basicForm.invalid) {
      alert("Please enter valid creditals")
      return;
    }
    this.isLoading.set(true);
    const reqPayLoad: any = {
      userId: localStorage.getItem('userId'),
      businessPartnerCode: this.userService.businessPartnerCode,
      basicDetails: this.basicForm.getRawValue()
    };
    if (this.sellerDetails()?.approvalStatus?.toLowerCase() === 'a') {
      reqPayLoad.isApprovedRecord = true;
    }
    this.userService.updateSellerDetails(reqPayLoad).subscribe({
      next: (res: any) => {
        if (res?.status === 'success') {
          this.isLoading.set(false);
          this.sellerDetails = res?.data;
          this.userService.setStepperData('sellerDetails', res?.data);
          this.userService.businessPartnerCode = res?.data?.businessPartnerCode;
          console.log(this.sellerDetails);
          this.cityRequired.set(false);
          this.commonButtons.forEach((item: any) => {
            item?.focusNextBtn()
          })
          this.isSaved.set(true);
        }
      },
      error: (err: any) => {
        this.isLoading.set(false);
      }
    })
  }
  Back() {
    this.router.navigate(['../general']);
  }
  Clear() {
    this.basicForm.reset();
    localStorage.removeItem('basicDetails')
    this.fromService.clearBasicData();
    this.isSaved.set(false);
    this.showSubmittedData.set(false);
    this.cityError.set(false);
    this.cityRequired.set(false);
    this.counter = Number(sessionStorage.getItem('counter'))
    this.codeGenerated.set(false);
    this.ngAfterViewInit();
  }
  clearCityDetails() {
    this.basicForm.patchValue({
      state: '',
      country: '',
      currency: ''
    });
  }
  Next() {
    if (this.isSaved()) this.router.navigate(['/address']);
    // this.showSubmittedData = false;
  }
  ratingLimit(event:any,fieldName:any){
    let value = event.target?.value;
    value = value.replace(/[^0-9.]/g, "");
    const parts = value.split(".");
    if(parts.length > 1){
      value = parts[0] + "." + parts[1];
    }
    if(value.startsWith(".")){
      value = "";
    }
    let num = Number(value);
    if(parts[0] === 10 && parts.length > 1){
      value = 10;
    }
    if(num > 10){
      value = "";
    }
    if(fieldName === 'salesRating'){
      if(num === 0){
        this.basicForm.get('paymentRating')?.disable();
        this.basicForm.get('paymentRating')?.patchValue('');
      } else if(num > 0){
        this.basicForm.get('paymentRating')?.enable();
      }
      event.target.value = value;
      this.basicForm.patchValue({[fieldName] : value})
    }
  }
  limitDays(event: any) {
    const value = event.target.value.replace(/[^0-9.]/g, '');
    event.target.value = value.substring(0, 5);
    this.basicForm.get('transitDays')?.setValue(event.target.value);
  }
  limitnum(event: any, fieldName: any) {
    let value = event.target.value;
    if(value.startsWith(".")){
      value = "";
    }
    value = value.replace(/[^0-9.]/g, "");
    this.basicForm.get(fieldName)?.setValue(value, { emitEvent: false });
  }
  onHandleAction(action: string) {
    switch (action) {
      case 'back':
        this.Back();
        break;
      case 'clear':
        this.Clear();
        break;
      case 'save':
        this.updateSellerDetails();
        break;
      case 'next':
        this.Next();
        break;
    }
  }
}
