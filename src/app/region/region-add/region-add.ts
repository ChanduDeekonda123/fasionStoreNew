import { Component, computed, signal } from '@angular/core';
import { CommonButtons } from "../../common-buttons/common-buttons";
import { CdkVirtualScrollableElement } from "@angular/cdk/scrolling";
import { ActivatedRoute, Router } from '@angular/router';
import { CommonTable } from "../../table/common-table/common-table";
import { masterTypes, region } from '../../user.config';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormsApi } from '../../shared/forms-api/forms-api';
@Component({
  selector: 'app-region-add',
  imports: [CommonTable, CommonButtons, ReactiveFormsModule],
  templateUrl: './region-add.html',
  styleUrl: './region-add.css',
})
export class RegionAdd {
  regionForm!: FormGroup;
  isSaved = signal(false);
  isEditMode = signal(false);
  regionColumns = signal(region);
  regionAddColumns = computed(() =>
    this.regionColumns().filter(col => col.screens?.includes('add'))
  );
  mode!: 'edit' | 'add';
  masterTypes = signal(masterTypes)
  openRegionForm = signal(false);
  selectIndex: any;
  regionTableData: any;
  constructor(
    private route: Router,
    private fb: FormBuilder,
    private userService: FormsApi,
    private activatedRoute: ActivatedRoute
  ) { }
  ngOnInit() {
    this.regionForm = this.fb.group({
      masterTypes: [null, Validators.required],
      code: [null, Validators.required],
      description: [null, Validators.required],
      remarks: [null, Validators.required],
      status: [{ value: true }]
    })
    this.regionTableData = this.userService.tableData;
  }
  addItem() {
    if (this.regionForm.invalid) {
      this.regionForm.markAllAsTouched();
      return;
    }
    const newItem = {
      ...this.regionForm.getRawValue(),
      selected: false
    };
    if (this.isEditMode() && this.selectIndex !== null) {
      const updated = [...this.userService.tableData()]
      updated.splice(this.selectIndex, 1, newItem);
      this.userService.tableData.set(updated);
    } else {
      this.userService.tableData.set([...this.userService.tableData(), newItem])
    }
    this.regionForm.reset({ status: true });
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
    this.openRegionForm.set(true);
    setTimeout(() => {
      this.regionForm.patchValue(event.row);
    }, 0)
  }
  openForm() {
    this.openRegionForm.set(true);
    this.mode = 'add';
  }
  closeForm() {
    this.openRegionForm.set(false);
  }
  openRegionList() {
    this.route.navigate(['/user/region']);
  }
  ClearForm() {
    this.regionForm.reset({ status: true });
  }
}
