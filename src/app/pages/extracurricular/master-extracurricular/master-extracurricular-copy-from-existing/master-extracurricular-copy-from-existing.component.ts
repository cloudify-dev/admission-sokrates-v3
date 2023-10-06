import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {ExtracurricularService} from '../../../../@core/api/extracurricular.service';
import * as moment from 'moment';
import {code} from '../../../../@core/data/code';
import {DateService} from '../../../../@core/api/date.service';

@Component({
  selector: 'skr-master-extracurricular-copy-from-existing',
  templateUrl: './master-extracurricular-copy-from-existing.component.html',
  styleUrls: ['./master-extracurricular-copy-from-existing.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasterExtracurricularCopyFromExistingComponent implements OnInit {

  loading = {
    save: false,
    rules: false,
    sessions: false,
    schooldays: false,
  };

  subscriber = {
    rules: null,
    save: null,
    sessions: null,
    schooldays: null,
  };

  validation = {
    time: true,
    date: true,
  };

  exculList = [];
  schooldays = [];
  rules = [];

  copyFormGroup: FormGroup;
  error = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private exculService: ExtracurricularService,
    private ref: ChangeDetectorRef,
    private dateService: DateService,
  ) {
  }

  ngOnInit(): void {
    this.initForm();
    this.getSchooldays();
  }

  initForm(): void {
    this.copyFormGroup = new FormGroup({
      origin_academic_year: new FormControl(null, Validators.required),
      origin_school_location_id: new FormControl(null, Validators.required),
      origin_school_level_id: new FormControl(null, Validators.required),
      origin_period_id: new FormControl(null),
      destination_academic_year: new FormControl(null, Validators.required),
      destination_school_location_id: new FormControl(null, Validators.required),
      destination_school_level_id: new FormControl(null, Validators.required),
      destination_period_id: new FormControl(null),
      extracurriculars: new FormArray([]),
    });
  }

  getExtracurricularsForm(): FormArray {
    return this.copyFormGroup.controls['extracurriculars'] as FormArray;
  }

  getScheduleForm(index: number): FormArray {
    return this.getExtracurricularsForm().at(index).get('schedules') as FormArray;
  }

  onPushSchedule(index: number, schedules: any): void {
    this.getScheduleForm(index).push(this.onAddNewSchedule(schedules));
  }

  onPopSchedule(index: number): void {
    // this.getScheduleForm(index).removeAt()
  }

  onAddNewSchedule(schedule: any): FormGroup {
    return new FormGroup({
      schoolday_id: new FormControl(schedule.schoolday_id, Validators.required),
      schoolday_name: new FormControl(schedule.schoolday_name, Validators.required),
      start_time: new FormControl(null, Validators.required),
      end_time: new FormControl(null, Validators.required),
      equipment: new FormControl(null),
      venue: new FormControl(null),
    });
  }

  onPushExtracurricular(excul: any): void {
    this.getExtracurricularsForm().push(this.onAddNewExtracurricular(excul));
  }

  onClearExtracurricular(): void {
    this.getExtracurricularsForm().setValue([]);
  }

  onAddNewExtracurricular(excul: any): FormGroup {
    return new FormGroup({
      excul_id: new FormControl(excul.excul_id, Validators.required),
      extracurricular_name: new FormControl(excul.extracurricular_name, Validators.required),
      schedules: new FormArray([]),
      start_date: new FormControl({value: null, disabled: true}, Validators.required),
      end_date: new FormControl({value: null, disabled: true}, Validators.required),
      sessions: new FormControl(null),
      sessions_label: new FormControl({value: 0, disabled: true}),
      max_registration_date: new FormControl({value: null, disabled: true}, Validators.required),
      excul_rule_id: new FormControl(null, Validators.required),
    });
  }

  getSchooldays(): void {
    if (this.subscriber.schooldays) {
      this.subscriber.schooldays.unsubscribe();
    }

    this.loading.schooldays = true;
    this.subscriber.schooldays =
      this
        .dateService
        .getSchoolDays()
        .subscribe(res => {
          if (res.status) {
            this.schooldays = res.data;
            this.schooldays.forEach(i => i.checked = false);
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.schooldays = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.schooldays = false;
          this.ref.detectChanges();
        });
  }

  getRules(schoolLocationId): void {
    if (this.subscriber.rules) {
      this.subscriber.rules.unsubscribe();
    }

    this.loading.rules = true;
    this.subscriber.rules =
      this
        .exculService
        .selectExtracurricularRuleList({
          school_location_id: schoolLocationId,
        }).subscribe(response => {
        if (response.status) {
          this.rules = response.data;
        } else {
          this.error = response.message;
          this.toastr.danger(this.error, code.error.error);
        }
        this.loading.rules = false;
        this.ref.detectChanges();
      }, error => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error, code.error.error);
        this.loading.rules = false;
        this.ref.detectChanges();
      });
  }

  onChangeOriginAcademicYear(item): void {
    this.copyFormGroup.controls['origin_academic_year'].markAsTouched();
    this.copyFormGroup.controls['origin_academic_year'].setValue(item ? item.academic_year : null);
    this.copyFormGroup.controls['origin_period_id'].markAsTouched();
    this.copyFormGroup.controls['origin_period_id'].setValue(item ? item.period_id : null);

    this.copyFormGroup.controls['origin_school_location_id'].setValue(null);
    this.copyFormGroup.controls['origin_school_level_id'].setValue(null);
    this.getExtracurricularsForm().clear();
    this.getExtracurricularsForm().setValue([]);
  }

  onChangeOriginSchoolLevelAndLocation(item): void {
    this.copyFormGroup.controls['origin_school_location_id'].markAsTouched();
    this.copyFormGroup.controls['origin_school_location_id'].setValue(item ? item.school_location_id : null);
    this.copyFormGroup.controls['origin_school_level_id'].markAsTouched();
    this.copyFormGroup.controls['origin_school_level_id'].setValue(item ? item.school_level_id : null);

    this.getExtracurricularsForm().clear();
    this.getExtracurricularsForm().setValue([]);

    if (item) {
      this.getRules(item.school_location_id);
    }
  }

  onChangeExcul(items: Array<any>): void {
    if (items.length > 0) {
      // validate
      const temp = this.getExtracurricularsForm().value.slice();
      for (const item of items) {
        const index = temp.findIndex(i => i.excul_id === item.excul_id);
        if (index === -1) {
          this.onPushExtracurricular(item);
        } else {
          temp.splice(index, 1);
        }
      }

      if (temp.length > 0) {
        const extracurriculars = this.getExtracurricularsForm().value;
        for (const t of temp) {
          const index = extracurriculars.findIndex(i => i.excul_id === t.excul_id);
          if (index !== -1) {
            this.getExtracurricularsForm().removeAt(index);
          }
        }
      }

    } else {
      this.getExtracurricularsForm().clear();
      this.getExtracurricularsForm().setValue([]);
    }
  }

  onChangeDestinationAcademicYear(item): void {
    this.copyFormGroup.controls['destination_academic_year'].markAsTouched();
    this.copyFormGroup.controls['destination_academic_year'].setValue(item ? item.academic_year : null);
    this.copyFormGroup.controls['destination_period_id'].markAsTouched();
    this.copyFormGroup.controls['destination_period_id'].setValue(item ? item.period_id : null);

    this.copyFormGroup.controls['destination_school_location_id'].setValue(null);
    this.copyFormGroup.controls['destination_school_level_id'].setValue(null);
  }

  onChangeDestinationSchoolLevelAndLocation(item): void {
    this.copyFormGroup.controls['destination_school_location_id'].markAsTouched();
    this.copyFormGroup.controls['destination_school_location_id'].setValue(item ? item.school_location_id : null);
    this.copyFormGroup.controls['destination_school_level_id'].markAsTouched();
    this.copyFormGroup.controls['destination_school_level_id'].setValue(item ? item.school_level_id : null);
  }

  onCheckSchoolDay(item: boolean, index: number, dayIndex: number): void {
    const schedules = this.getScheduleForm(index).value;
    const scheduleIndex = schedules.findIndex(i => i.schoolday_id === this.schooldays[dayIndex].schoolday_id);

    if (scheduleIndex === -1) {
      this.getScheduleForm(index).push(this.onNewExculSchedules(this.schooldays[dayIndex]));
    } else {
      this.getScheduleForm(index).removeAt(scheduleIndex);
    }

    this.sessionCount(index);
    this.onValidateDisableForm(index);
  }

  onValidateDate(index: number): void {
    if (
      this.getExtracurricularsForm().at(index).get('start_date').value
      && this.getExtracurricularsForm().at(index).get('end_date')
    ) {
      const startDate = moment(this.getExtracurricularsForm().at(index).get('start_date').value, 'YYYY-MM-DD');
      const endDate = moment(this.getExtracurricularsForm().at(index).get('end_date').value, 'YYYY-MM-DD');

      if (startDate && endDate) {

        if (startDate > endDate || endDate < startDate) {
          this.validation.date = false;
        } else {

          this.validation.date = true;
          if (this.getExtracurricularsForm().at(index).get('max_registration_date').value) {
            const maxRegistrationDate = moment(this.getExtracurricularsForm().at(index).get('max_registration_date').value, 'YYYY-MM-DD');
            if (maxRegistrationDate) {

              if (maxRegistrationDate >= startDate && maxRegistrationDate <= endDate) {
                this.validation.date = true;
              } else {
                this.validation.date = false;
              }

            }
          }
        }
      }
    }
  }

  onValidateTime(exculIndex: number, scheduleIndex: number): void {
    if (
      this.getScheduleForm(exculIndex).at(scheduleIndex).get('start_time').value
      && this.getScheduleForm(exculIndex).at(scheduleIndex).get('end_time').value
    ) {
      const startTime = moment(this.getScheduleForm(exculIndex).at(scheduleIndex).get('start_time').value).format('HH:mm');
      const endTime = moment(this.getScheduleForm(exculIndex).at(scheduleIndex).get('end_time').value).format('HH:mm');
      this.validation.time = !(startTime > endTime || endTime < startTime);
    }
  }

  onValidateDisableForm(index): void {
    const valid = this.getExtracurricularsForm().at(index).get('schedules').value.length === 0;
    if (valid) {
      this.getExtracurricularsForm().at(index).get('start_date').disable();
      this.getExtracurricularsForm().at(index).get('end_date').disable();
      this.getExtracurricularsForm().at(index).get('max_registration_date').disable();
    } else {
      this.getExtracurricularsForm().at(index).get('start_date').enable();
      this.getExtracurricularsForm().at(index).get('end_date').enable();
      this.getExtracurricularsForm().at(index).get('max_registration_date').enable();
    }
  }

  sessionCount(index: number): void {
    if (
      this.getExtracurricularsForm().at(index).get('start_date').value
      && this.getExtracurricularsForm().at(index).get('end_date').value
    ) {

      if (this.subscriber.sessions) {
        this.subscriber.sessions.unsubscribe();
      }

      this.loading.sessions = true;
      this.subscriber.sessions =
        this
          .exculService
          .masterExtracurricularSessions({
            academic_year: this.copyFormGroup.controls['origin_academic_year'].value,
            school_location_id: this.copyFormGroup.controls['origin_school_location_id'].value,
            start_date: this.getExtracurricularsForm().at(index).get('start_date').value,
            end_date: this.getExtracurricularsForm().at(index).get('end_date').value,
            schoolday_ids: encodeURIComponent(this.getExtracurricularsForm().at(index).get('schedules').value.map(i => i.schoolday_id)),
          })
          .subscribe(res => {
            if (res.status) {
              const data = res.data;
              this.getExtracurricularsForm().at(index).get('sessions').setValue(data.length);
              this.getExtracurricularsForm().at(index).get('sessions_label').setValue(data.length);
            } else {
              this.error = res.message;
              this.toastr.danger(this.error, code.error.error);
            }
            this.loading.sessions = false;
            this.ref.detectChanges();
          }, err => {
            this.error = code.error.internal_server_error;
            this.toastr.danger(this.error, code.error.error);
            this.loading.sessions = false;
            this.ref.detectChanges();
          });
    }
  }

  onNewExculSchedules(schedule: any = null): FormGroup {
    return new FormGroup({
      'schoolday_id': new FormControl(schedule.schoolday_id, Validators.required),
      'schoolday_name': new FormControl(schedule.schoolday_name, Validators.required),
      'start_time': new FormControl(schedule.start_time, Validators.required),
      'end_time': new FormControl(schedule.end_time, Validators.required),
      'venue': new FormControl(schedule.venue),
      'equipment': new FormControl(schedule.equipment),
    });
  }

  onGetExculSchedules(): FormArray {
    return (this.copyFormGroup.controls['schedules']) as FormArray;
  }

  onPopExculSchedules(idx: number): void {
    this.onGetExculSchedules().removeAt(idx);
  }

  onPushExculSchedules(schedule: any = null): void {
    this.onGetExculSchedules().push(this.onNewExculSchedules(schedule));
  }

  onCancel(): void {
    this.router.navigate(['../'], {relativeTo: this.route});
  }

  convertDateTime(): void {
    const exculs = this.copyFormGroup.value.extracurriculars;

    for (const excul of exculs) {
      excul.start_date = new Date(excul.start_date).toISOString();
      excul.end_date = new Date(excul.end_date).toISOString();
      excul.max_registration_date = new Date(excul.max_registration_date).toISOString();
      for (const schedule of excul.schedules) {
        schedule.start_time = new Date(schedule.start_time).toISOString();
        schedule.end_time = new Date(schedule.end_time).toISOString();
      }
    }
  }

  onSubmit(): void {
    if (this.copyFormGroup.invalid) {
      this.toastr.danger('Form Invalid!', code.error.error, {
        preventDuplicates: true,
        duration: 0,
      });
      return;
    }

    if (
      this.copyFormGroup.controls['origin_academic_year'].value === this.copyFormGroup.controls['destination_academic_year'].value
      && this.copyFormGroup.controls['origin_school_location_id'].value === this.copyFormGroup.controls['destination_school_location_id'].value
    ) {
      this.toastr.warning('Cannot copy to the same academic year and school location', code.warning.warning, {
        preventDuplicates: true,
        duration: 0,
      });
      return;
    }

    this.convertDateTime();

    if (this.subscriber.save) {
      this.subscriber.save.unsubscribe();
    }

    this.loading.save = true;
    this.subscriber.save =
      this
        .exculService
        .masterExtracurricularCopyFromExisting(
          this.copyFormGroup.value,
        ).subscribe(response => {
        if (response.status) {
          this.toastr.success('Success Copy From Existing', 'Success');
          this.router.navigate(['../'], {relativeTo: this.route});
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
