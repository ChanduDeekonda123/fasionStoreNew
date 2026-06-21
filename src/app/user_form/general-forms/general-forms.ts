import { Component, ElementRef, QueryList, signal, ViewChild, ViewChildren } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonButtons } from '../../common-buttons/common-buttons';
import { FromData } from '../../service/from-data';
import { FormsApi } from '../../shared/forms-api/forms-api';
import { Spinner } from "../../spinner/spinner";
import { generalField } from '../../user.config';
@Component({
	selector: 'app-general-forms',
	imports: [FormsModule, ReactiveFormsModule, CommonButtons, Spinner],
	templateUrl: './general-forms.html',
	styleUrl: './general-forms.css',
})
export class GeneralForms {
	generalFields = signal(generalField)
	isActive = signal(true);
	isLoading = signal(false);
	generalForm!: FormGroup;
	sellerDetails = signal<any>(null);
	submittedData = signal<any[]>([]);
	isSaved = signal(false);
	codeGenerated = signal(false);
	cityRequired = signal(false);
	mode!: 'add' | 'edit' | 'view';
	origialStatus = signal(false);
	@ViewChild('businessPartnerInput') businessPartnerInput!: ElementRef;
	@ViewChildren(CommonButtons) commonButtons!: QueryList<CommonButtons>;
	cityData: any = {
		"warangal": { state: "Telangana", country: "Indian", currency: "INR" },
		"chennai": { state: "Tamil Nadu", country: "Indian", currency: "INR" },
		"mumbai": { state: "Maharashtra", country: "Indian", currency: "INR" },
	}
	private focusStep = 0;
	cityError = signal(false);
	minInactiveDate: any;
	constructor(
		private fb: FormBuilder,
		private router: Router,
		private fromService: FromData,
		private userService: FormsApi,
	) { }
	ngOnInit() {
		this.generalForm = this.fb.group({
			businessPartner: [null, Validators.required],
			businessPartnerCode: [null],
			actualPartner: [null, Validators.required],
			city: [null, Validators.required],
			state: [null],
			country: [null],
			pincode: [null, [Validators.required, Validators.pattern(/^[0-9]{6}$/)]],
			currency: [null],
			website: [null, Validators.required],
			status: [{ value: true, disabled: true }],
			reason: [null],
			inActiveDate: [null]
		});
		const data = this.userService.getStepperData('sellerDetails');
		const status = data?.approvalStatus;
		if (status === 'd') {
			this.generalForm.get('status')?.enable();
		} else if (status === 'a') {
			this.generalForm.get('status')?.enable();
		} else if (status === 'p') {
			this.generalForm.get('status')?.disable();
		}
		const savedData = this.userService.getStepperData('sellerDetails');
		if (savedData?.generalDetails) {
			this.generalForm.patchValue(savedData?.generalDetails);
			this.isSaved.set(true);
			this.sellerDetails = savedData;
		}
		this.mode = this.userService.mode;
		this.origialStatus.set(this.generalForm.get('status')?.value);
		const today = new Date();
		this.minInactiveDate = today.toISOString().split('T')[0];
	}
	get isStatusChanged(): boolean {
		return (
			this.mode === 'edit' && this.generalForm.get('status')?.value !== this.origialStatus()
		);
	}
	get showInactiveDate(): boolean {
		const currentStatus = this.generalForm.get('status')?.value;
		return (
			this.mode === 'edit' && this.origialStatus() === true && currentStatus === false
		);
	}
	trimInput(fieldName: string) {
		const ctrl = this.generalForm.get(fieldName);
		if (typeof ctrl?.value === 'boolean') return;
		if (ctrl && typeof ctrl.value === 'string') {
			ctrl.setValue(ctrl.value.trim().toLowerCase());
		}
	}
	ngAfterViewInit() {
		setTimeout(() => {
			this.businessPartnerInput.nativeElement.focus();
		}, 0);
	}
	focus(element: any, event?: Event) {
		event?.preventDefault();
		this.commonButtons.forEach((item: any) => {
			item?.focusSaveBtn()
		})
	}
	focusNext(field: any) {
		field.focus();
	}
	handleAction(action: any) {
		switch (action) {
			case 'clear':
				this.Clear();
				break;
			case 'save':
				this.saveGeneralDetails();
				break;
			case 'next':
				this.Next();
				break;
		}
	}
	saveGeneralDetails() {
		this.generalForm.markAllAsTouched();
		if (this.generalForm.invalid) {
			// alert("Please enter valid creditals");
			return;
		}
		this.isLoading.set(true);
		let reqPayLoad: any;
		if (this.sellerDetails()?.isNewRecord) {
			reqPayLoad = {
				userId: localStorage.getItem('userId'),
				businessPartnerCode: this.sellerDetails()?.businessPartnerCode,
				generalDetails: this.generalForm.getRawValue()
			};
			if (this.sellerDetails()?.approvalStatus?.toLowerCase() === 'a') {
				reqPayLoad['isApprovedRecord'] = true;
			}
		} else {
			reqPayLoad = {
				userId: this.userService.userId,
				userName: localStorage.getItem('u_username'),
				generalDetails: this.generalForm.getRawValue()
			};
		}
		this.userService.saveGeneralDetails(reqPayLoad).subscribe({
			next: (res: any) => {
				if (res?.status === "success") {
					this.isLoading.set(false);
					this.sellerDetails = res?.data;
					this.userService.businessPartnerCode = res?.data?.businessPartnerCode;
					this.userService.setStepperData('sellerDetails', res?.data);
					this.cityRequired.set(false);
					this.clearReasonFields();
					console.log(this.sellerDetails);
					this.isSaved.set(true);
					this.commonButtons.forEach((item: any) => {
						item?.focusNextBtn();
					});
				}
			},
			error: (err: any) => {
				this.isLoading.set(false);
			}
		});
	}
	clearReasonFields() {
		this.generalForm.get('reason')?.setValue(null);
		this.generalForm.get('inActiveDate')?.setValue(null);
	}
	Next() {
		if (this.isSaved()) this.router.navigate(['/basic']);
	}
	Clear() {
		this.exceptBusinessPartnerCode();
		this.generalForm.reset({
			status: { value: true, disabled: true }
		});
		this.fromService.clearAll();
		this.fromService.resetCounter();
		this.isSaved.set(false);
		this.cityError.set(false);
		this.cityRequired.set(false);
	}
	getSequenceCode() {
		if (this.sellerDetails()?.isNewRecord === true) return;
		if (this.generalForm.get('businessPartner')?.invalid) {
			return;
		}
		this.isLoading.set(true);
		this.userService.getSequenceCode().subscribe({
			next: (res: any) => {
				if (res?.status?.toLowerCase() === 'success') {
					this.isLoading.set(false);
					this.generalForm.get('businessPartnerCode')?.setValue(res.seqCode);
					this.codeGenerated.set(true);
				}
			},
			error: (res: any) => {
				this.isLoading.set(false);
			}
		})
		// const editIndex = this.fromService.editIndex;
		// if (editIndex !== null) return;
		// if (this.codeGenerated) {
		// 	return;
		// }
		// const newCode = this.fromService.getNextCode();
		// this.generalForm.patchValue({ businessPartnerCode: newCode });
		// this.codeGenerated = true;
	}
	autoFillDetails() {
		let city = this.generalForm.get('city')?.value;
		if (!city) {
			this.cityError.set(false);
			this.cityRequired.set(true);
			this.clearCityDetails();
			return;
		}
		this.cityRequired.set(false);
		if (this.cityData[city]) {
			this.cityError.set(false);
			this.generalForm.patchValue({
				state: this.cityData[city].state,
				country: this.cityData[city].country,
				currency: this.cityData[city].currency
			});
		} else {
			this.cityError.set(true);
			this.clearCityDetails();
		}
	}
	clearCityDetails() {
		this.generalForm.patchValue({
			state: '',
			country: '',
			currency: ''
		});
	}
	limitNumber(event: any) {
		const value = event.target.value.replace(/[^0-9]/g, '');
		this.generalForm.get('pincode')?.setValue(value.substring(0, 6));
	}
	exceptBusinessPartnerCode() {
		const code = this.generalForm.get('businessPartnerCode')?.value;
		this.generalForm.reset({
			businessPartner: '',
			actualPartner: '',
			city: '',
			state: '',
			country: '',
			pincode: '',
			website: '',
			currency: '',
			businessPartnerCode: code
		});
		this.codeGenerated.set(true);
	}
}
