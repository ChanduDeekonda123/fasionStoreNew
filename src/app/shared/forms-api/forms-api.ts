import { computed, Injectable, signal } from '@angular/core';
import { HttpService } from '../http-service/http-service';
import { delay, Observable, of } from 'rxjs';
import { END_POINT_URL } from '../../constant';
import { actionsKeys, status } from '../../user.config';
export type Mode = 'add' | 'edit' | 'view';
@Injectable({
  providedIn: 'root',
})
export class FormsApi {
  stepperData: any = {};
  sellerDetails: any = {};
  businessPartnerCode: any;
  userId: string = '6935921d291621a90ce5b24d';
  userName: string = 'ChanduD';
  permissions = signal<any>(null);
  summaryRow = signal<any[]>([]);
  // tableData = signal<any[]>([]);
  filterDropDown = signal({
    businessPartner: [] as string[],
    storeName: [] as string[],
    status: [] as string[],
    createdOn: [] as number[],
    country: [] as string[],
  })
  tableData1: any[] = [];
  tableData = signal<any[]>([]);
  constructor(
    private httpService: HttpService,
  ) { }
  saveGeneralDetails(payload: any): Observable<any> {
    if (this.stepperData?.sellerDetails?.isNewRecord) {
      return this.httpService.putMethod(END_POINT_URL.UPDATE_SELLERDETAILS, payload);
    } else {
      return this.httpService.postMethod(END_POINT_URL.SAVE_GENERALDETAILS, payload);
    }
  }
  clearSellerDetails() {
    this.sellerDetails = null;
    this.stepperData['sellerDetails'] = null;
  }
  updateSellerDetails(payload: any): Observable<any> {
    return this.httpService.putMethod(END_POINT_URL.UPDATE_SELLERDETAILS, payload)
  }
  getSellerList(payload: any): Observable<any> {
    return this.httpService.getMethodWithParams(END_POINT_URL.SHOW_SELLERLIST, payload);
  }
  getSellerByCode(payload: any): Observable<any> {
    return this.httpService.getMethodWithParams(END_POINT_URL.GETSELLERBY_CODE, payload);
  }
  deleteSeller(id: any): Observable<any> {
    return this.httpService.deleteMethod(END_POINT_URL.DELETE_SELLERLIST + '/' + id);
  }
  getSequenceCode(): Observable<any> {
    return this.httpService.getMethod(END_POINT_URL.SEQUENCE_CODE);
  }
  sendForApprovel(payload: any): Observable<any> {
    return this.httpService.putMethod(END_POINT_URL.SENDFOR_APPROVEL, payload);
  }
  getSellerCount(payload: any): Observable<any> {
    return this.httpService.getMethodWithParams(END_POINT_URL.GETSELLER_COUNT, payload)
  }
  setStepperData(key: any, data: any) {
    this.stepperData[key] = data;
  }
  getStepperData(key: any) {
    return this.stepperData[key];
  }
  loginUser(payload: any): Observable<any> {
    return this.httpService.postMethod(END_POINT_URL.LOGIN_USER, payload);
  }
  ///admin
  updateUserAccesss(payload: any): Observable<any> {
    return this.httpService.putMethod(END_POINT_URL.UPDATE_USERACCESS, payload);
  }
  getUser(): Observable<any> {
    return this.httpService.getMethod(END_POINT_URL.GET_USERDATA);
  }
  getUserAccess(userId?: any): Observable<any> {
    const id = userId || localStorage.getItem('userId');
    return this.httpService.getMethod(END_POINT_URL.GET_USERACCESS + '/' + id);
  }

  get mode(): Mode {
    const viewMode = this.getStepperData('viewMode');
    if (viewMode === actionsKeys['edit']) {
      return 'edit';
    }
    if (viewMode === actionsKeys['view']) {
      return 'view';
    }
    return 'add';
  }
  // getUserAccess(): Observable<any> {
  //   const mockResponse = {
  //     status: 'success',
  //     data: {
  //       readonly: false,
  //       save: false,
  //       edit: true,
  //       delete: true,
  //       approvel: true
  //     }
  //   }
  //   return of(mockResponse);
  // }
  getUserAccessHistoryMock(userId: string) {
    const mockHistory = [
      {
        userId: '1',
        updatedAt: '2026-01-05T10:20:30Z',
        updatedBy: 'Admin',
        previousPermissions: { readonly: true, approval: false, edit: false, canSave: false, canDelete: false },
        newPermissions: { readonly: false, approval: false, edit: true, canSave: true, canDelete: false }
      },
      {
        userId: '2',
        updatedAt: '2026-01-01T11:15:20Z',
        updatedBy: 'Admin',
        previousPermissions: { readonly: false, approval: false, edit: true, canSave: true, canDelete: false },
        newPermissions: { readonly: false, approval: true, edit: false, canSave: false, canDelete: false }
      }
    ];
    return of({ status: 'success', data: mockHistory });
  }
  levelOfPermissions() {
    const levelPermissionsData = [
      {
        level: 1,
        name: "Manager",
        date: "2026-02-15",
        status: "Approved",
        remarks: "Looks good"
      },
      {
        level: 2,
        name: "Director",
        date: "2026-02-16",
        status: "Pending",
        remarks: "Waiting review"
      },
      {
        level: 3,
        name: "Director",
        date: "2026-02-16",
        status: "Originator",
        remarks: "Waiting review"
      },
      {
        level: 4,
        name: "Director",
        date: "2026-02-16",
        status: "Skipped",
        remarks: "Waiting review"
      },
      {
        level: 5,
        name: "Director",
        date: "2026-02-16",
        status: "Returned",
        remarks: "Waiting review"
      },
      {
        level: 6,
        name: "Director",
        date: "2026-02-16",
        status: "Rejected",
        remarks: "Waiting review"
      },
    ];
    return of({ status: 'success', data: levelPermissionsData });
  }
}
