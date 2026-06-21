import { Injectable } from '@angular/core';
@Injectable({
  providedIn: 'root',
})
export class AccessService {
  private access= {
    readonly: true, //if true only open approvel only \
    save:false,
    edit: true,
    delete: true,
    approvel: false //if true open only pending
  };
  setAccess(data:any){
    this.access = data;
  }
  getAccess(){
    return this.access
  }

}
