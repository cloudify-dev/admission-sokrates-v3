import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  Input,
  ChangeDetectorRef,
} from '@angular/core';
import {AttendanceService} from '../../../@core/api/attendance.service';
import {FormControl, FormGroup} from '@angular/forms';
import {NbToastRef, NbToastrService} from '@nebular/theme';
import {code} from '../../../@core/data/code';
import {ActivatedRoute, Router} from '@angular/router';
import * as moment from 'moment';

@Component({
  selector: 'skr-upload-teacher-attendance-data',
  templateUrl: './upload-teacher-attendance-data.component.html',
  styleUrls: ['./upload-teacher-attendance-data.component.scss'],
})
export class UploadTeacherAttendanceDataComponent implements OnInit {

    today = moment(new Date()).format('YYYY-MM-DD');

    teacherAttendanceDataTable: any;
    teacherAttendanceTableColHeaders: string[];
    teacherAttendanceTableColumns: any[];
    teacherAttendanceTableOptions: any;
    teacherAttendanceData: any = [{}];
    masterAttendanceData: any = [{}];

    error: boolean = false;
    loading: boolean = false;

    // FILTER
    academicYear: string = null;
    academicCalendarId: number = null;
    schoolLevelId: number = null;
    schoolLocationId: number = null;

    constructor(
        private attendanceService: AttendanceService,
        // private modalService: NgbModal,
        private ref: ChangeDetectorRef,
        private toastr: NbToastrService,
        private router: Router,
        private route: ActivatedRoute,
    ) {
        this.teacherAttendanceDataTable = [];
        this.teacherAttendanceTableColHeaders = [
            '<span select-class="font-weight-bold text-danger">Personnel Id</span>',
            '<span select-class="font-weight-bold text-danger">Personnel Name</span>',
            '<span select-class="font-weight-bold text-danger">Attendance Type</span>',
            '<span select-class="font-weight-bold text-danger">Tap In</span>',
            '<span select-class="font-weight-bold text-danger">Tap Out</span>',
            '<span select-class="font-weight-bold text-danger">Late</span>',
            '<span select-class="font-weight-bold text-danger">Notes</span>',
        ];

        this.teacherAttendanceTableOptions = {
          height: 250,
          rowHeaders: true,
          colWidths: 175,
          columnSorting: true,
          stretchH: 'all',
          contextMenu: {
            callback: () => {

            },
          },
          className: 'htCenter htMiddle',
          fixedColumnsLeft: 1,
        };
    }

    ngOnInit() {
        this.getMasterAttendance();
    }

    close() {

    }

    onAddRow() {
       this.teacherAttendanceDataTable.push({});
       const lastIdx = (this.teacherAttendanceDataTable.length - 1);
       this.ref.detectChanges();
    }

    onRemoveRow() {
        if (this.teacherAttendanceDataTable.length > 0) {
            this.teacherAttendanceDataTable.pop();
        }
    }

    emptyValidator = function (value, callback) {
        if (!value) {
          callback(false);
        } else {
          callback(true);
        }
    };

    afterChangeTeacherAttendance(event: any) {

    }

    getMasterAttendance() {
        this.error = null;
        this.loading = true;
        this.ref.detectChanges();
        this.attendanceService.getMasterAttendance()
        .subscribe(res => {
          if (res.status) {
            this.masterAttendanceData = res.data.map(function(i) {
                return i.attendance_type;
            });
            this.loading = false;
            this.ref.detectChanges();

            this.teacherAttendanceTableColumns = [
               {data: 0,  type: 'text', allowEmpty: false, validator: this.emptyValidator},
               {data: 1,  type: 'text', allowEmpty: false, validator: this.emptyValidator},
               {data: 2,  type: 'dropdown', allowEmpty: false, validator: this.emptyValidator, source: this.masterAttendanceData},
               {data: 3,  type: 'text', allowEmpty: false, validator: this.emptyValidator},
               {data: 4,  type: 'text', allowEmpty: false, validator: this.emptyValidator},
               {data: 5,  type: 'dropdown', allowEmpty: false, validator: this.emptyValidator, source: ['YES', 'NO']},
               {data: 6,  type: 'text', allowEmpty: true, validator: this.emptyValidator},
            ];


            this.ref.detectChanges();

          } else {
            this.error = res.message;
            this.loading = false;
            this.ref.detectChanges();
          }
        }, err => {
            this.loading = false;
            this.ref.detectChanges();
        });
    }

    onSubmit() {
        this.error = null;
        this.loading = true;
        this.ref.detectChanges();
        this.attendanceService.createTeacherAttendance({items: this.teacherAttendanceDataTable, is_upload: true, date: this.today})
        .subscribe(res => {
          if (res.status) {
            this.toastr.success('Data Saved', 'Attendance');

            this.loading = false;
            this.ref.detectChanges();

            this.router.navigate(['.'], {relativeTo: this.route.parent});
          } else {
            this.error = res.message;
            this.loading = false;
            this.ref.detectChanges();
          }
        }, err => {
            this.loading = false;
            this.ref.detectChanges();
        });
    }

    onChangeAcademicYear(item) {
       this.academicCalendarId = item.id;
       this.academicYear = item.academic_year;
    }

    onChangeSchoolLevelRelation(item) {
       this.schoolLevelId = item.school_locations[0].school_level_id;
       this.schoolLocationId = item.school_locations[0].school_location_id;

       this.getTeacherAttendanceList();
    }

    getTeacherAttendanceList() {
        this.error = null;
        this.loading = true;
        this.ref.detectChanges();
        this.attendanceService.getTeacherAttendanceList(this.academicCalendarId)
        .subscribe((response) => {
            this.teacherAttendanceData = response.data;
            if (this.teacherAttendanceData.length > 0) {
                for (let i = this.teacherAttendanceData.length - 1; i >= 0; i--) {
                    this.teacherAttendanceDataTable.push({
                        0: this.teacherAttendanceData[i].personnel_id,
                        1: this.teacherAttendanceData[i].personnel_name,
                        2: null,
                        3: null,
                        4: null,
                        5: null,
                        6: null,
                        7: this.teacherAttendanceData[i].staff_id,
                    });
                }
            }

            this.loading = false;
            this.ref.detectChanges();
        }, error => {
            this.loading = false;
            this.ref.detectChanges();
        });
    }

}
