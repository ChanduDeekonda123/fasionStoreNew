import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterOutlet } from "@angular/router";
import { MatIcon } from "@angular/material/icon";

@Component({
  selector: 'app-admin-dashboard',
  imports: [MatIcon, RouterOutlet],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboard {
  adminSidebar:boolean = false;
  constructor(
    private router:Router,
    private route:ActivatedRoute
    ){}
    ngOnInit(){
      
    }
    openDrawer(){
      this.adminSidebar = !this.adminSidebar;
    }
    goTo(path:string){
      this.router.navigate([path],{relativeTo:this.route});
    }
}
