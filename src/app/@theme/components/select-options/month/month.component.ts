import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input, OnChanges,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import {AcademicService} from '../../../../@core/api/academic.service';
import {NbOptionComponent, NbSelectComponent, NbToastrService} from '@nebular/theme';
import {LocalStorageService} from '../../../../@core/utils/local-storage.service';
import {code} from '../../../../@core/data/code';
import {ApiModel} from '../../../../@core/data/api';
import {getMonth} from 'date-fns';


@Component({
  selector: 'skr-month-select-options',
  templateUrl: './month.component.html',
  styleUrls: ['./month.component.scss'],
})
export class MonthSelectOptionsComponent implements OnInit, OnChanges {

  fullMonthList = [
      {
          id: '01',
          name: 'January',
      },
      {
          id: '02',
          name: 'February',
      },
      {
          id: '03',
          name: 'March',
      },
      {
          id: '04',
          name: 'April',
      },
      {
          id: '05',
          name: 'May',
      },
      {
          id: '06',
          name: 'June',
      },
      {
          id: '07',
          name: 'July',
      },
      {
          id: '08',
          name: 'August',
      },
      {
          id: '09',
          name: 'September',
      },
      {
          id: '10',
          name: 'October',
      },
      {
          id: '11',
          name: 'November',
      },
      {
          id: '12',
          name: 'December',
      },
    ];

  @Input()
  placeholder = 'Select Month';

  @Input()
  shape = 'rectangle';

  @Input()
  size = 'medium';

  @Input()
  status = 'basic';

  @Input()
  loading = false;

  @Input()
  multiple = false;

  @Input()
  isDisabled = false;

  @Input()
  resetFormTrigger = false;

  @Input()
  academicYear = null;

  @Input()
  periodId = null;

  @Input()
  schoolLevelId = null;

  @Input()
  schoolLocationId = null;

  @Input()
  attendance_start_date = null;

  @Input()
  attendance_end_date = null;

  @Input()
  usingLocalStorage = true;

  data: any;
  selectedItem = null;
  items: ApiModel<any>;

  @Output()
  monthChanged = new EventEmitter();

  monthList = [];
  subscriber: any;

  constructor(
    private academicService: AcademicService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) {
  }

  ngOnInit() {
    if (this.academicYear || this.periodId) this.academicStartEndDate();
    else this.monthList = this.fullMonthList;
  }

  onChangeSelected() {
    this.monthChanged.emit(this.selectedItem);
    this.ref.detectChanges();
  }

  ngOnChanges(changes): void {
    this.selectedItem = null;
    if (this.academicYear || this.periodId || this.schoolLevelId || this.schoolLocationId) {
      this.monthList = [];
      this.academicStartEndDate();
    }
  }

  academicStartEndDate() {
    this.loading = true;

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.subscriber = this.academicService
      .academicStartEndDate({
        academic_year: this.academicYear,
        period_id: +this.periodId,
        school_location_id: +this.schoolLocationId,
        school_level_id: +this.schoolLevelId,
      })
      .subscribe(res => {
          if (res.status) {

            this.items = res;
            // console.log(this);
            // console.log('THIS ITEMS RES', this.items);
            // console.log('start date', new Date(this.items.data.academic_start_date));
            // console.log('end date', new Date(this.items.data.academic_end_date));
            // console.log('START MONTH', getMonth(new Date(this.items.data.academic_start_date)));
            // console.log('END MONTH', getMonth(new Date(this.items.data.academic_end_date)));

            const startMonth = +getMonth(new Date(this.items.data.attendance_start_date));
            const endMonth = +getMonth(new Date(this.items.data.attendance_end_date));

            this.monthList = this.fullMonthList.filter(idx => +idx.id > startMonth && +idx.id <= endMonth + 1);

          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading = false;
          this.ref.detectChanges();
        });
  }
}
