import { Injectable } from '@angular/core';
import { environment } from '../../../Environment/environment';
import { catchError,throwError } from 'rxjs';
import { HttpClient,HttpErrorResponse } from '@angular/common/http';
@Injectable({
  providedIn: 'root',
})
export class HttpService {
  
  mainUrl:any = environment?.apiBaseUrl;
  constructor(private httpClient: HttpClient){

  }
  getCompleteUrl(url :any){
    return this.mainUrl + url;
  }
  getMethod(endPoint: any){
    const url = this.getCompleteUrl(endPoint);
    return this.httpClient.get(url);
  }
  postMethod(endPoint:any,payload:any){
    const url = this.getCompleteUrl(endPoint);
    return this.httpClient.post(url, payload).pipe(
      catchError((error: HttpErrorResponse) =>{
        console.log(error);
        return throwError(() => error);
      })
    );
  }
  putMethod(endPoint:any,payload:any){
    const url = this.getCompleteUrl(endPoint);
    return this.httpClient.put(url, payload);
  }
  getMethodWithParams(endPoint:any, payload:any){
    const url = this.getCompleteUrl(endPoint);
    return this.httpClient.get(url, {params:payload})
  }
  deleteMethod(endPoint:any){
    const url = this.getCompleteUrl(endPoint);
    return this.httpClient.delete(url).pipe(
      catchError((error:HttpErrorResponse) =>{
        console.log(error);
        return throwError(()=> error);
      })
    );
  }
}
