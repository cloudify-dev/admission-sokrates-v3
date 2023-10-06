import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {DatePipe} from '@angular/common';
import {AcademicService} from '../../../@core/api/academic.service';
import {DateService} from '../../../@core/api/date.service';
import {FormBuilder, FormControl, FormGroup, Validators} from '@angular/forms';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../@core/data/code';
import * as moment from 'moment';

@Component({
  selector: 'skr-school-setting-academic-edit',
  templateUrl: './school-setting-academic-edit.component.html',
  styleUrls: ['./school-setting-academic-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchoolSettingAcademicEditComponent implements OnInit {

  loading = {
    init: false,
    save: false,
    days: false,
  };

  subscriber = {
    init: null,
    save: null,
    days: null,
  };

  validation = {
    days: true,
  };

  academicCalendarId: number = null;
  academicCalendarData: any;
  academicCalendarForm: FormGroup;

  schoolDays = [];

  constructor(
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private academicService: AcademicService,
    private fb: FormBuilder,
    private toastr: NbToastrService,
    private dateService: DateService,
    private datePipe: DatePipe,
  ) { }

  ngOnInit(): void {
    this.initAcademicCalendarForm();
    this.getDays();
    this.route.params.subscribe(params => {
      this.academicCalendarId = +params.id;
      if (this.academicCalendarId) {
        this.getAcademicCalendarDetail();
      }
    });
  }

  getDays(): void {
    if (this.subscriber.days) {
      this.subscriber.days.unsubscribe();
    }
    this.loading.days = true;
    this.subscriber.days =
      this
        .dateService
        .getSchoolDays()
        .subscribe(res => {
          if (res.status) {
            this.schoolDays = res.data;
            this.schoolDays.forEach(i => {
              i.checked = false;
            });
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.days = false;
          this.ref.detectChanges();
        }, err => {
          this.loading.days = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
  }

  initAcademicCalendarForm(): void {
    this.academicCalendarForm = this.fb.group({
      academic_calendar_id: new FormControl(null, Validators.required),
      academic_start_date: new FormControl(null, Validators.required),
      academic_start_date_label: new FormControl(null),
      academic_end_date: new FormControl(null, Validators.required),
      academic_end_date_label: new FormControl(null),
      attendance_start_date: new FormControl(null, Validators.required),
      attendance_start_date_label: new FormControl(null),
      attendance_end_date: new FormControl(null, Validators.required),
      attendance_end_date_label: new FormControl(null),
      angkatan: new FormControl(null),
      period_id: new FormControl(null),
      period_name: new FormControl(null),
      pathway_name: new FormControl(null),
      year_level_name: new FormControl(null),
      year_level_name_label: new FormControl({value: null, disabled: true}),
      school_location_name: new FormControl(null),
      school_location_name_label: new FormControl({value: null, disabled: true}),
      school_level_name: new FormControl(null),
      school_level_name_label: new FormControl({value: null, disabled: true}),
      schoolday: new FormControl([]),
    });
  }

  getAcademicCalendarDetail(): void {
    if (this.subscriber.init) {
      this.subscriber.init.unsubscribe();
    }
    this.loading.init = true;
    this.subscriber.init =
      this
        .academicService
        .getAcademicCalendarDetail(this.academicCalendarId)
        .subscribe(res => {
          if (res.status) {
            this.academicCalendarData = res.data;
            if (this.academicCalendarData) {
              this.updateFormValue();
            }
          }
          this.loading.init = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.init = false;
          this.ref.detectChanges();
        });
  }

  validateDays(): void {
    this.validation.days = this.schoolDays.filter(i => i.checked === true).length > 0;
  }

  updateFormValue() {
    this.academicCalendarForm.patchValue({
      academic_calendar_id: this.academicCalendarData.academic_calendar_id,
      academic_start_date: new Date(this.academicCalendarData.start_date),
      academic_start_date_label: moment(new Date(this.academicCalendarData.start_date)).format('MMM, DD YYYY'),
      academic_end_date: new Date(this.academicCalendarData.end_date),
      academic_end_date_label: moment(new Date(this.academicCalendarData.end_date)).format('MMM, DD YYYY'),
      attendance_start_date: new Date(this.academicCalendarData.attendance_start_date),
      attendance_start_date_label: moment(new Date(this.academicCalendarData.attendance_start_date)).format('MMM, DD YYYY'),
      attendance_end_date: new Date(this.academicCalendarData.attendance_end_date),
      attendance_end_date_label: moment(new Date(this.academicCalendarData.attendance_end_date)).format('MMM, DD YYYY'),
      angkatan: this.academicCalendarData.angkatan,
      period_id: this.academicCalendarData.period_id,
      period_name: this.academicCalendarData.period_name,
      year_level_name: this.academicCalendarData.year_level_name,
      year_level_name_label: this.academicCalendarData.year_level_name,
      pathway_name: this.academicCalendarData.pathway_name,
      school_location_name: this.academicCalendarData.school_location_name,
      school_location_name_label: this.academicCalendarData.school_location_name,
      school_level_name: this.academicCalendarData.school_level_name,
      school_level_name_label: this.academicCalendarData.school_level_name,
    });
    if (this.academicCalendarData.schoolday.length > 0) {
      const days = this.academicCalendarData.schoolday;
      for (const day of this.schoolDays) {
        day.checked = false;
        const filter = days
          .filter(i => i.schoolday_name.trim() === day.schoolday_name.trim())
          .filter(i => i.is_schoolday === true);
        if (filter.length > 0) {
          day.checked = true;
        }
      }
    }

    this.validateDays();
  }

  onCheckAllDay(item): void {
    this.schoolDays.forEach(i => {
      i.checked = item;
    });
    this.validateDays();
  }

  onCheckDay(item, index): void {
    this.schoolDays[index].checked = item;
    this.validateDays();
  }

  onChangeDate(item, tag: string): void {
    if (tag === 'academic_start_date') {
      this.academicCalendarForm.controls['academic_start_date'].setValue(new Date(item));
      this.academicCalendarForm.controls['academic_start_date_label'].setValue(moment(new Date(item)).format('MMM, DD YYYY'));
    } else if (tag === 'academic_end_date') {
      this.academicCalendarForm.controls['academic_end_date'].setValue(new Date(item));
      this.academicCalendarForm.controls['academic_end_date_label'].setValue(moment(new Date(item)).format('MMM, DD YYYY'));
    } else if (tag === 'attendance_start_date') {
      this.academicCalendarForm.controls['attendance_start_date'].setValue(new Date(item));
      this.academicCalendarForm.controls['attendance_start_date_label'].setValue(moment(new Date(item)).format('MMM, DD YYYY'));
    } else {
      this.academicCalendarForm.controls['attendance_end_date'].setValue(new Date(item));
      this.academicCalendarForm.controls['attendance_end_date_label'].setValue(moment(new Date(item)).format('MMM, DD YYYY'));
    }
  }

  onCancel(): void {
    this.router.navigate(['/pages/school-setting'], {relativeTo: this.route});
  }

  convertDate(): void {
    const academicStartDate = this.academicCalendarForm.controls['academic_start_date'].value;
    const academicEndDate = this.academicCalendarForm.controls['academic_end_date'].value;
    const attendanceStartDate = this.academicCalendarForm.controls['attendance_start_date'].value;
    const attendanceEndDate = this.academicCalendarForm.controls['attendance_end_date'].value;

    this.academicCalendarForm.controls['academic_start_date'].setValue(moment(academicStartDate).format('YYYY-MM-DD'));
    this.academicCalendarForm.controls['academic_end_date'].setValue(moment(academicEndDate).format('YYYY-MM-DD'));
    this.academicCalendarForm.controls['attendance_start_date'].setValue(moment(attendanceStartDate).format('YYYY-MM-DD'));
    this.academicCalendarForm.controls['attendance_end_date'].setValue(moment(attendanceEndDate).format('YYYY-MM-DD'));
  }

  onClickSave(): void {
    this.convertDate();
    if (this.subscriber.save) {
      this.subscriber.save.unsubscribe();
    }
    this.academicCalendarForm.controls['schoolday'].setValue(this.schoolDays);
    this.loading.save = true;
    this.subscriber.save =
      this
        .academicService
        .updateAcademicCalendar(this.academicCalendarForm.value)
        .subscribe(response => {
          if (response.status) {
            this.router.navigate(['../../list/academic'], {relativeTo: this.route});
            this.toastr.success('Data Successfully Saved !', 'SUCCESS');
          } else {
            this.toastr.danger(response.message, code.error.error);
          }
          this.loading.save = false;
          this.ref.detectChanges();
        }, error => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.save = false;
          this.ref.detectChanges();
        });
  }

}
