import { Component, ElementRef, signal, ViewChild, WritableSignal } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { FormsApi } from '../../shared/forms-api/forms-api';
import { CommonTable } from "../../table/common-table/common-table";
import { adminWorkFlow } from "../../user.config";
import { CommonButtons } from "../../common-buttons/common-buttons";
import { Router } from '@angular/router';
@Component({
  selector: 'app-admin-work-flow',
  imports: [CommonTable, ReactiveFormsModule, FormsModule, MatButtonModule,
    MatFormFieldModule, MatInputModule, MatAutocompleteModule, MatIconModule],
  templateUrl: './admin-work-flow.html',
  styleUrl: './admin-work-flow.css',
})
export class AdminWorkFlow {
  adminColumns = signal(adminWorkFlow);
  // adminData: any;
  openWorkFlow = signal(false);
  isEditMode = signal(false);
  adminWorkForm!: FormGroup;
  tableData = signal<any[]>([]);
  selectedIndex: number | null = null;
  @ViewChild('adminUnit') adminUnit!: ElementRef;
  options: string[] = ['One', 'Two', 'Three', 'Four'];
  unitAutos: string[] = ['One', 'Two', 'Three'];
  levelAutos: string[] = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];
  assignedAutos: string[] = ['chandu', 'nagaraju', 'bharath'];
  valueBaseds: string[] = ['yes', 'no'];
  mode!: 'edit' | 'add';
  @ViewChild('adminDoc') adminDoc!: ElementRef;
  @ViewChild('adminLevel') adminLevel!: ElementRef;
  @ViewChild('adminAssigned') adminAssigned!: ElementRef;
  @ViewChild('adminMaxValue') adminMaxValue!: ElementRef;
  @ViewChild('adminMinValue') adminMinValue!: ElementRef;
  @ViewChild('adminValueBased') adminValueBased!: ElementRef;
  @ViewChild('adminMailTo') adminMailTo!: ElementRef;
  isSumbitDisabled = signal(true);
  isSaveDiabled = signal(true);
  recoundCount = signal<any>([]);
  constructor(
    private userService: FormsApi,
    private fb: FormBuilder,
    private router: Router
  ) { }
  ngOnInit() {
    this.adminWorkForm = this.fb.group({
      unit: ['null', Validators.required],
      doc: ['null', Validators.required],
      level: ['null', Validators.required],
      assignedToUser: ['null', Validators.required],
      valueBased: ['null', Validators.required],
      minValue: ['null', Validators.required],
      maxValue: ['null', Validators.required],
      mailTo: ['null', [Validators.required, Validators.email]],
      remarks: ['null'],
      status: [{ disabled: true }]
    });
  }
  addItem() {
    if (this.adminWorkForm.invalid) {
      this.adminWorkForm.markAllAsTouched();
      return;
    }
    const newItem = {
      ...this.adminWorkForm.getRawValue(),
      selected: false
    };
    if (this.isEditMode() && this.selectedIndex !== null) {
      this.tableData.update(items => {
        const updated = [...items];
        updated.splice(this.selectedIndex!, 1, newItem);
        return updated;
      });
    } else {
      this.tableData.update(items => [...items, newItem]);
    }
    this.adminWorkForm.reset({ disabled: true, status: true });
    this.isSaveDiabled.set(false);
    this.focusFirstEle();
  }
  saveAdmin() {
    const newRows = this.tableData();
    this.userService.tableData.update(old => [
      ...old,
      ...newRows
    ]);
    this.recoundCount.set(this.userService.tableData().length);
    this.isSumbitDisabled.set(false);
  }
  submitWorkflow() {
    this.userService.tableData1.push(this.tableData);
  }
  editWorkFlow(event: any) {
    this.mode = 'edit';
    this.selectedIndex = event.index;
    this.isEditMode.set(true);
    this.openWorkFlow.set(true);
    setTimeout(() => {
      this.adminWorkForm.patchValue(event.row);
      // this.adminUnit?.nativeElement?.focus();
    }, 0);
  }
  openForm() {
    this.openWorkFlow.set(true);
    this.isEditMode.set(false);
    this.adminWorkForm.reset();
    this.adminWorkForm.get('status')?.setValue(true);
    this.mode = 'add';
    this.focusFirstEle();
  }
  focusFirstEle() {
    setTimeout(() => {
      this.adminUnit.nativeElement.focus();
    }, 10)
  }
  focusNext(field: HTMLElement) {
    field.focus();
  }
  resetForm() {
    this.adminWorkForm.reset({ disabled: true, status: true });
    this.isEditMode.set(false);
  }
  closeForm() {
    this.openWorkFlow.set(false);
    this.mode = 'add';
  }
  clearForm() {
    this.adminWorkForm.reset({ disabled: true, status: true });
    this.focusFirstEle()
  }
  openList() {
    this.router.navigate(['/admin/adminList'])
  }
}
