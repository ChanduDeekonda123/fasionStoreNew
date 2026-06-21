import { Component, computed, Input } from '@angular/core';
import { FormsApi } from '../shared/forms-api/forms-api';
import { NgxDaterangepickerMd } from 'ngx-daterangepicker-material';
import { FormsModule } from '@angular/forms';
import dayjs from 'dayjs';
@Component({
  selector: 'app-common-drop-down',
  imports: [NgxDaterangepickerMd, FormsModule],
  standalone: true,
  templateUrl: './common-drop-down.html',
  styleUrl: './common-drop-down.css',
})
export class CommonDropDown {
  selectedRange: any;
  rangeFormat: string = 'MM/DD/YYYYY';
  startDate: any;
  @Input() dropDownValues:any;
  endDate: any;
  @Input() showCommonFilters:boolean = false;
  showCustomRangeLabel: boolean =true;
  dateFormat:string = "";
  alwaysShowCalendars: boolean = true;
  isInvalidDate(currentDate: dayjs.Dayjs): boolean{
    return currentDate.isAfter(dayjs(), 'day');
  }
  maxDate: dayjs.Dayjs | undefined;
  defaultMaxDate = dayjs('2099-12-31').endOf('day');
  defaultMinDate = dayjs('1976-01-010').startOf('day')
  constructor(
    private userService: FormsApi
  ) { }
  ngOnInit() {
    // this.ranges = {
    //   'Today': [dayjs().format(this.rangeFormat), dayjs().format(this.rangeFormat)],
    //   'Yesterday': [dayjs().subtract(1, 'days').format(this.rangeFormat), dayjs().subtract(1, 'days').format(this.rangeFormat)],
    //   'Recent': [dayjs().subtract(6, 'days').format(this.rangeFormat), dayjs().format(this.rangeFormat)],
    //   'This Week': [dayjs().startOf('week').add(1, 'day').format(this.rangeFormat), dayjs().format(this.rangeFormat)],
    //   'Last 30 Days': [dayjs().subtract(29, 'days').format(this.rangeFormat), dayjs().format(this.rangeFormat)],
    //   'This Month': [dayjs().startOf('month').format(this.rangeFormat), dayjs().format(this.rangeFormat)],
    //   'Last Month': [dayjs().subtract(1, 'month').startOf('month').format(this.rangeFormat), dayjs().subtract(1, 'month').endOf('month').format(this.rangeFormat)]
    // };
  }
  onFilterChange(event: Event, field: string) {
    const value = (event.target as HTMLSelectElement).value;
    this.userService.filterDropDown.update(f => ({
      ...f,
      [field]: value === '' ? [] : field === 'status' ? [value === 'true'] : value
    }));
  }
  onDateRangeChange(range: any) {
    if (!range || !range.startDate || !range.endDate) {
      this.startDate = null;
      this.endDate = null;
      this.selectedRange = null;
      this.userService.filterDropDown.update(f => ({
        ...f,
        createdOn: []
      }));
      return;
    }
    this.startDate = range.startDate.toDate();
    this.endDate = range.endDate.toDate();
    this.userService.filterDropDown.update(f => ({
      ...f,
      createdOn: [this.startDate, this.endDate]
    }));
  }
}








