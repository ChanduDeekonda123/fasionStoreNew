import { Injectable } from '@angular/core';
@Injectable({
  providedIn: 'root',
})
export class FromData {
  public generalFields: any[] = [];
  public basicFields:any[] = [];
  public generalDataList:any[] = [];
  public basicDataList:any[] = [];
  counter: number = 1;
  editIndex: any = null;
  visibleFields:{[key: string]:boolean} = {};
  ////////////////////////
  setGeneralFields(fields: any[]) {
    this.generalFields = fields;
  }
  getGeneralFields() {
    return this.generalFields;
  }
  setBasicFields(fields: any[]) {
    this.basicFields = fields;
  }
  getBasicFields() {
    return this.basicFields;
  }
///////////////////////////
  addGeneralData(data:any){
    data.isActive = true;
    this.generalDataList.push(data);
  }
  getGeneralDataList(){
    return this.generalDataList;
  }
  clearGeneralData(){
    this.generalDataList = [];
  }
  getBasicDataList(){
    return this.basicDataList;
  }
  addBasicData(data:any){
    this.basicDataList.push(data);
  }
  clearBasicData(){
    this.basicDataList = [];
  }
  clearAll(){
    this.clearBasicData();
    this.clearGeneralData();
  }
  ////////////////
  getNextCode(){
    let code = "USER" + ("00000" + this.counter).slice(-5);
    this.counter++;
    return code;
  }
  resetCounter(){
    this.counter = 1;
  }
  //////////////////
  removeData(index:number){
    this.getGeneralDataList().splice(index,1);
    this.getBasicDataList().splice(index,1);
  }
  //////////////
  setEditIndex(i:number){
    this.editIndex = i;
  }
  clearIndex(){
    this.editIndex = null;
  }
  ///////////////
  setVisibleFields(fields: any[]) {
    fields.forEach(f => {
      if (this.visibleFields[f.key] === undefined) {
        this.visibleFields[f.key] = true;
      }
    });
  }
}
