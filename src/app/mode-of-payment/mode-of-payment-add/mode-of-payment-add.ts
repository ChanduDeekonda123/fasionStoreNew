import { Component, computed, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsApi } from '../../shared/forms-api/forms-api';
import { currency, modeOfPayment } from '../../user.config';
import { CommonButtons } from "../../common-buttons/common-buttons";
import { CommonTable } from "../../table/common-table/common-table";
@Component({
  selector: 'app-mode-of-payment-add',
  imports: [ReactiveFormsModule, CommonButtons, CommonTable],
  templateUrl: './mode-of-payment-add.html',
  styleUrl: './mode-of-payment-add.css',
})
export class ModeOfPaymentAdd {
selectIndex: any;
  modeOfPaymentColumns = signal(modeOfPayment);
  modeOfPaymentForm!: FormGroup;
  isSaved = signal(false);
  openmodeOfPaymentForm = signal(false);
  isEditMode = signal(false);
  mode!: 'edit' | 'add';
  modeOfPaymentAddColumns = computed(() =>
    this.modeOfPaymentColumns().filter(col => col.screens?.includes('add'))
  );
  currentTableData: any;
  constructor(
    private route: Router,
    private fb: FormBuilder,
    private userService: FormsApi,
    private activatedRoute: ActivatedRoute
  ) { }
  ngOnInit() {
    this.modeOfPaymentForm = this.fb.group({
      currencyCode: [null, Validators.required],
      description: [null, Validators.required],
      symbol: [null, Validators.required],
      remarks: [null, Validators.required],
      status: [{ value: true }]
    })
    this.currentTableData = this.userService.tableData
  }
  addItem() {
    if (this.modeOfPaymentForm.invalid) {
      this.modeOfPaymentForm.markAllAsTouched();
      return;
    }
    const newItem = {
      ...this.modeOfPaymentForm.getRawValue(),
      selected: false
    };
    if (this.isEditMode() && this.selectIndex !== null) {
      const updated = [...this.userService.tableData()]
      updated.splice(this.selectIndex, 1, newItem);
      this.userService.tableData.set(updated);
    } else {
      this.userService.tableData.set([...this.userService.tableData(), newItem])
    }
    this.modeOfPaymentForm.reset({ status: true });
  }
  handleAction(action: any) {
    switch (action) {
      case 'clear': this.ClearForm(); break;
      case 'save': this.SaveForm(); break;
      case 'next': this.NextForm(); break;
    }
  }
  SaveForm() {
    this.isSaved.set(true);
  }
  NextForm() {
    if (this.isSaved()) this.route.navigate(['/user/region/region-confirmation'], { relativeTo: this.activatedRoute })
  }
  editRegionForm(event: any) {
    this.isEditMode.set(true);
    this.selectIndex = event.index;
    this.openmodeOfPaymentForm.set(true);
    setTimeout(() => {
      this.modeOfPaymentForm.patchValue(event.row);
    }, 0)
  }
  openCurrencyList() {
    this.route.navigate(['/user/mode-of-payment']);
  }
  openForm() {
    this.openmodeOfPaymentForm.set(false);
  }
  ClearForm() {
    this.modeOfPaymentForm.reset({ status: true });
  }
  closeForm() {
    this.openmodeOfPaymentForm.set(false);
  }
}