import { Component, computed, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CommonButtons } from "../../common-buttons/common-buttons";
import { FormsApi } from '../../shared/forms-api/forms-api';
import { CommonTable } from "../../table/common-table/common-table";
import { region} from '../../user.config';
@Component({
  selector: 'app-region-confirmation',
  imports: [CommonButtons, CommonTable],
  templateUrl: './region-confirmation.html',
  styleUrl: './region-confirmation.css',
})
export class RegionConfirmation {
  mode!: 'view' | 'edit';
  regionColumns = signal(region);
  tableDataConfirmation: any[] = [];
  regionConfirmationColumns = computed(() =>
    this.regionColumns().filter( col => col.screens.includes('confirm'))
  )
  constructor(
    private route: Router,
    private userService: FormsApi
  ) { }
  ngOnInit() {
    this.tableDataConfirmation = this.userService.tableData();
  }
  openRegionList() {
    this.route.navigate(['/user/region']);
  }
  navigateTo() {
    
  }
}
