import { Component, signal } from '@angular/core';
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIcon } from '@angular/material/icon';
import { ActivatedRoute, Router, RouterOutlet } from "@angular/router";
import { list, masterdropDown } from '../user.config';

@Component({
  selector: 'app-user-dashboard',
  imports: [MatFormFieldModule, RouterOutlet,MatIcon],
  templateUrl: './user-dashboard.html',
  styleUrl: './user-dashboard.css',
})
export class UserDashboard {
  adminSidebar = signal(false);
  showDropDown = signal(false);
  openMasterList = signal(false);
  list = signal(list);
  masterList = signal(masterdropDown)
  constructor(
    private router: Router,
    private route: ActivatedRoute
  ) { }
  ngOnInit() { }
  openDrawer() {
    this.adminSidebar.update(v => !v);
  }
  goTo(link: string) {
    this.router.navigate([link], { relativeTo: this.route })
  }
  openDropDown(){
    this.showDropDown.update(v => !v);
    this.openMasterList.set(false)
  }
  openDropDown2(){
    this.router.navigate(['/user/userList']);
    this.openMasterList.set(false);
    this.showDropDown.set(false);
  }
  openMaster(){
    this.openMasterList.update(v => !v);
  }
}
