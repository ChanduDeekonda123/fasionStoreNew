import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { AccessService } from '../service/access/access-service';
import { FormsApi } from '../shared/forms-api/forms-api';
export type ButtonAction = 'clear' | 'save' | 'next' | 'back';
@Component({
  selector: 'app-common-buttons',
  imports: [CommonModule],
  templateUrl: './common-buttons.html',
  styleUrl: './common-buttons.css',
})
export class CommonButtons implements OnInit, AfterViewInit {
  @Input() disableSave: boolean = false;
  @Input() disableNext: boolean = false;
  @Input() showBack: boolean = false;
  @Input() approvel: boolean = false;
  @Input() commonBtns: boolean = false;
  @Input() mode!: 'add' | 'edit' | 'view';
  @Output() action = new EventEmitter<ButtonAction>();
  @ViewChild('saveBtn') saveBtn!: ElementRef;
  @ViewChild('nextBtn') nextBtn!: ElementRef;
  @Input() newCustomer: boolean = false;
  @Input() confirmation: boolean = false;
  // @Input() permission:any;
  constructor(
    private router: Router,
    private accessService: AccessService,
    private userService: FormsApi
  ) {
  }
  ngOnInit() {
  }
  ngAfterViewInit() {
    setTimeout(() => {
      console.log(this.saveBtn);
      this.saveBtn = this.saveBtn;
    })
  }
  emit(action: any) {
    this.action.emit(action);
  }
  focusSaveBtn() {
    setTimeout(() => {
      this.saveBtn?.nativeElement?.focus();
    }, 100)
  }
  focusNextBtn() {
    if (this.nextBtn?.nativeElement) {
      this.nextBtn.nativeElement.focus();
    }
  }
  isSaveDisabled(): boolean {
    const p = this.userService.permissions();
    if (p?.canSave && !p?.edit) {
      return true;
    }
    return false;
  }
  isClearDisabled(){
    return !!this.userService.permissions()?.edit;
  }
  goToList() {
    this.router.navigate(['/user/userList']);
  }
}
