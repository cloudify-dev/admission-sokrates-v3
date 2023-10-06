import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {code} from '../../../../@core/data/code';
import {ExtracurricularService} from '../../../../@core/api/extracurricular.service';
import {NbToastrService} from '@nebular/theme';
import {DatePipe} from '@angular/common';
import {ActivatedRoute, Router} from '@angular/router';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {TranslateService} from '@ngx-translate/core';
import * as moment from 'moment';

@Component({
  selector: 'skr-attendance-entry',
  templateUrl: './attendance-entry.component.html',
  styleUrls: ['./attendance-entry.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AttendanceEntryComponent implements OnInit {

  loading = {
    detail: false,
    save: false,
  };

  attendanceStatus = [
    {label: 'Present', value: true},
    {label: 'Absent', value: false},
  ];

  params = {
    excul_id: null,
    date: null,
  };

  subscriber = {
    save: null,
    detail: null,
  };

  masterStudentList = [];
  data = null;
  error = null;
  form: FormGroup;

  constructor(
    private exculService: ExtracurricularService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private datePipe: DatePipe,
    private router: Router,
    private route: ActivatedRoute,
    private translate: TranslateService,
  ) {
  }

  ngOnInit(): void {
    this.initForm();
    this.getParams();
  }

  getParams(): void {
    this.route.params
      .subscribe(res => {
        this.params.excul_id = +res.id;
        this.params.date = res.date;
        this.form.controls['date'].setValue(moment(new Date(res.date)).format('dddd, DD MMMM YYYY'));
        this.form.controls['date_label'].setValue(moment(new Date(res.date)).format('dddd, DD MMMM YYYY'));
        this.getAttendanceDetail();
      });
  }

  initForm(): void {
    this.form = new FormGroup({
      academic_year: new FormControl(null),
      excul_name: new FormControl(null),
      category_name: new FormControl(null),
      participant_fee: new FormControl(null),
      minimum_participant: new FormControl(null),
      maximum_participant: new FormControl(null),
      total_participant: new FormControl(null),
      is_attendance: new FormControl(null),
      sessions: new FormControl(null),
      date: new FormControl(null),
      date_label: new FormControl(null),
      start_date: new FormControl(null),
      end_date: new FormControl(null),
      start_time: new FormControl(null),
      end_time: new FormControl(null),
      year_levels: new FormControl(null),
      year_level_names: new FormControl(null),
      attendances: new FormControl([], Validators.required),
    });
  }

  getAttendanceDetail(): void {

    if (this.subscriber.detail) {
      this.subscriber.detail.unsubscribe();
    }

    this.loading.detail = true;
    this.subscriber.detail = this.exculService.exculAttendanceDetail({
      excul_id: this.params.excul_id,
      date: this.params.date,
    }).subscribe(response => {
      if (response.status) {
        this.data = response.data;
        this.form.patchValue({
          academic_year: this.data.excul_detail.academic_year,
          excul_name: this.data.excul_detail.extracurricular_name,
          category_name: this.data.excul_detail.category_name,
          participant_fee: this.data.excul_detail.participation_fee,
          minimum_participant: this.data.excul_detail.minimum_participant,
          maximum_participant: this.data.excul_detail.maximum_participant,
          total_participant: this.data.excul_detail.total_participant,
          is_attendance: this.data.excul_detail.is_attendance,
          sessions: this.data.excul_detail.sessions,
          start_date: this.data.excul_detail.start_date,
          end_date: this.data.excul_detail.end_date,
          start_time: this.data.excul_detail.start_time,
          end_time: this.data.excul_detail.end_time,
          year_levels: this.data.excul_detail.year_levels,
          year_level_names: this.data.excul_detail.year_levels ? this.data.excul_detail.year_levels.map(i => i.year_level_name).sort().join(', ') : '-',
          attendances: this.data.attendance_detail,
        });
        const students = this.form.get('attendances').value;
        for (const student of students) {
          if (student.attendance_status === null) {
            student.attendance_status = true;
          }
        }
      } else {
        this.error = response.message;
        this.toastr.danger(this.error, code.error.error);
      }
      this.loading.detail = false;
      this.ref.detectChanges();
    }, error => {
      this.loading.detail = false;
      this.error = code.error.internal_server_error;
      this.toastr.danger(this.error, code.error.error);
      this.ref.detectChanges();
    });
  }

  onChangeAttendanceStatus(item, rowIndex): void {
    const students = this.form.get('attendances').value;
    students[rowIndex].attendance_status = item ? item.value : null;
  }

  onClickSave(): void {
    if (this.subscriber.save) {
      this.subscriber.save.unsubscribe();
    }

    this.form.value.date = this.params.date;
    this.form.value.excul_id = this.params.excul_id;

    this.loading.save = true;
    this.subscriber.save =
      this
        .exculService
        .exculAttendanceUpdate(this.form.value)
        .subscribe(response => {
          if (response.status) {
            this.translate.get('other.menu_extracurricular.extracurricular_attendance.entry_edit_modal').subscribe((text) => {
              this.toastr.success(text.changes_successfully_saved, text.success);
              this.router.navigate(['../../../'], {relativeTo: this.route});
            });
          } else {
            this.error = response.message;
            this.toastr.danger(this.error, code.error.error);
          }
          this.loading.save = false;
          this.ref.detectChanges();
        }, error => {
          this.error = code.error.internal_server_error;
          this.toastr.danger(this.error, code.error.error);
          this.loading.save = false;
          this.ref.detectChanges();
        });
  }

}
