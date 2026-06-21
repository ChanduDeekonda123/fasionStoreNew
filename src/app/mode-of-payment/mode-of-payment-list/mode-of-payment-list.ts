import { Component, computed, signal } from '@angular/core';
import { CommonTable } from "../../table/common-table/common-table";
import { modeOfPayment } from '../../user.config';
import { ActivatedRoute, Router } from '@angular/router';
@Component({
  selector: 'app-mode-of-payment-list',
  imports: [CommonTable],
  templateUrl: './mode-of-payment-list.html',
  styleUrl: './mode-of-payment-list.css',
})
export class ModeOfPaymentList {
  currencyColumns = signal(modeOfPayment)
  currencyListColumns = computed(() =>
    this.currencyColumns().filter(col => col.screens?.includes('list'))
  );
  currentTab = signal(0);
  constructor(
    private route:Router,
    private activatedRoute:ActivatedRoute
  ) {}
  ngOnInit(){
    
  }
  addModeOfPayment(){
    this.route.navigate(['mode-of-payment-add'], { relativeTo: this.activatedRoute})
  }
}
