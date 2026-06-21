import { Component, computed, signal } from '@angular/core';
import { CommonTable } from "../../table/common-table/common-table";
import { ActivatedRoute, Router } from '@angular/router';
import { currency } from '../../user.config';

@Component({
  selector: 'app-currency-list',
  imports: [CommonTable],
  templateUrl: './currency-list.html',
  styleUrl: './currency-list.css',
})
export class CurrencyList {
  currencyColumns = signal(currency)
  currentTab = signal(0);
  currencyListColumns = computed(() =>
    this.currencyColumns().filter(col => col.screens?.includes('list'))
  );
  constructor(
    private route: Router,
    private activatedRoute: ActivatedRoute
  ) { }
  ngOnInit() {
    
  }
  addCurrency() {
    this.route.navigate(['currency-add'], { relativeTo: this.activatedRoute });
  }
}
