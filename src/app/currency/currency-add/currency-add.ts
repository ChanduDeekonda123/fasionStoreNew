import { Component, computed, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsApi } from '../../shared/forms-api/forms-api';
import { CommonTable } from "../../table/common-table/common-table";
import { CommonButtons } from "../../common-buttons/common-buttons";
import { currency } from '../../user.config';
@Component({
  selector: 'app-currency-add',
  imports: [CommonTable, CommonButtons, ReactiveFormsModule],
  templateUrl: './currency-add.html',
  styleUrl: './currency-add.css',
})
export class CurrencyAdd {
  selectIndex: any;
  currencyColumns = signal(currency);
  currencyForm!: FormGroup;
  isSaved = signal(false);
  openCurrencyForm = signal(false);
  isEditMode = signal(false);
  mode!: 'edit' | 'add';
  currencyAddColumns = computed(() =>
    this.currencyColumns().filter(col => col.screens?.includes('add'))
  );
  currentTableData: any;
  constructor(
    private route: Router,
    private fb: FormBuilder,
    private userService: FormsApi,
    private activatedRoute: ActivatedRoute
  ) { }
  ngOnInit() {
    this.currencyForm = this.fb.group({
      currencyCode: [null, Validators.required],
      description: [null, Validators.required],
      symbol: [null, Validators.required],
      remarks: [null, Validators.required],
      status: [{ value: true }]
    })
    this.currentTableData = this.userService.tableData
  }
  addItem() {
    if (this.currencyForm.invalid) {
      this.currencyForm.markAllAsTouched();
      return;
    }
    const newItem = {
      ...this.currencyForm.getRawValue(),
      selected: false
    };
    if (this.isEditMode() && this.selectIndex !== null) {
      const updated = [...this.userService.tableData()]
      updated.splice(this.selectIndex, 1, newItem);
      this.userService.tableData.set(updated);
    } else {
      this.userService.tableData.set([...this.userService.tableData(), newItem])
    }
    this.currencyForm.reset({ status: true });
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
    this.openCurrencyForm.set(true);
    setTimeout(() => {
      this.currencyForm.patchValue(event.row);
    }, 0)
  }
  openCurrencyList() {
    this.route.navigate(['/user/currency']);
  }
  openForm() {
    this.openCurrencyForm.set(false);
  }
  ClearForm() {
    this.currencyForm.reset({ status: true });
  }
  closeForm() {
    this.openCurrencyForm.set(false);
  }
}
