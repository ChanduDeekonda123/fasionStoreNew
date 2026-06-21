import { Component, computed, signal } from '@angular/core';
import { MatIcon } from "@angular/material/icon";
import { MatFormFieldModule } from "@angular/material/form-field";
import { ActivatedRoute, Router } from '@angular/router';
import { CommonTable } from "../../table/common-table/common-table";
import { region, userList_dropDown } from '../../user.config';
import { FormsApi } from '../../shared/forms-api/forms-api';
@Component({
  selector: 'app-region-list',
  imports: [MatFormFieldModule, CommonTable],
  templateUrl: './region-list.html',
  styleUrl: './region-list.css',
})
export class RegionList {
  regionColumns = signal(region);
  currentTab = signal(0);
  regionListColumns = computed(() =>
    this.regionColumns().filter(col => col.screens?.includes('list'))
  );
  // regionFilterColumns = computed(() =>
  //   this.regionColumns().filter(col => col.screens?.includes('filter'))
  // );
  constructor(
    private route: Router,
    private activatedRoute: ActivatedRoute,
    private userService: FormsApi
  ) { }
  ngOnInit() {
  }
  // userListDropDowns = userList_dropDown.map(item => ({
  //   ...item,
  //   values: computed(() =>
  //     [...new Set(this.userService.summaryRow().map(x => x[item.key]))]
  //   )
  // }));
  addRegion() {
    this.route.navigate(['region-add'], { relativeTo: this.activatedRoute });
  }
}
