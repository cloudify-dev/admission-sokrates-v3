import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {ScheduleService} from '../../../../@core/api/schedule.service';
import {code} from '../../../../@core/data/code';
import * as moment from 'moment';

@Component({
  selector: 'skr-view-schedule-edit',
  templateUrl: './view-schedule-edit.component.html',
  styleUrls: ['./view-schedule-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ViewScheduleEditComponent implements OnInit {

  loading = {
    get_detail: false,
    get_list: false,
    save: false,
  };

  subscribers = {
    detail: null,
    list: null,
    save: null,
  };

  validation = {
    no_data: false,
    is_exists: true,
    is_time_valid: true,
    is_schedule_empty: false,
  };

  days = [
    {day_name: 'Monday'},
    {day_name: 'Tuesday'},
    {day_name: 'Wednesday'},
    {day_name: 'Thursday'},
    {day_name: 'Friday'},
  ];

  form: FormGroup;

  schedules = null;


  constructor(
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private scheduleService: ScheduleService,
  ) { }

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.form = new FormGroup({
      academic_year: new FormControl(null, Validators.required),
      period_id: new FormControl(null, Validators.required),
      period_name: new FormControl(null),
      school_name: new FormControl(null),
      school_location_id: new FormControl(null, Validators.required),
      school_location_name: new FormControl(null),
      school_level_id: new FormControl(null, Validators.required),
      school_level_name: new FormControl(null),
      year_level_id: new FormControl(null, Validators.required),
      year_level_name: new FormControl(null),
      pathway_id: new FormControl(null, Validators.required),
      class_id: new FormControl(null, Validators.required),
      class_name: new FormControl(null),
      weekly_schedules: new FormControl([]),
    });
  }

  onChangeAcademicYear(item): void {
    this.form.controls['academic_year'].markAsTouched();
    this.form.controls['academic_year'].setValue(item ? item.academic_year : null);

    this.form.controls['period_id'].markAsTouched();
    this.form.controls['period_id'].setValue(item ? +item.period_id : null);
    this.form.controls['period_name'].setValue(item ? item.period_name : null);

    this.form.controls['school_name'].setValue(null);
    this.form.controls['school_location_id'].setValue(null);
    this.form.controls['school_location_name'].setValue(null);
    this.form.controls['school_level_id'].setValue(null);
    this.form.controls['school_level_name'].setValue(null);
    this.form.controls['year_level_id'].setValue(null);
    this.form.controls['year_level_name'].setValue(null);
    this.form.controls['pathway_id'].setValue(null);
    this.form.controls['class_id'].setValue(null);
    this.form.controls['class_name'].setValue(null);
    this.form.controls['weekly_schedules'].setValue([]);
  }

  onChangeSchoolLevelAndLocation(item): void {
    this.form.controls['school_level_id'].markAsTouched();
    this.form.controls['school_level_id'].setValue(item ? +item.school_level_id : null);
    this.form.controls['school_level_name'].setValue(item ? item.school_level_name : null);


    this.form.controls['school_location_id'].markAsTouched();
    this.form.controls['school_location_id'].setValue(item ? +item.school_location_id : null);
    this.form.controls['school_location_name'].setValue(item ? item.school_location_name : null);

    this.form.controls['school_name'].setValue(item ? item.school_name : null);

    this.form.controls['year_level_id'].setValue(null);
    this.form.controls['year_level_name'].setValue(null);
    this.form.controls['pathway_id'].setValue(null);
    this.form.controls['class_id'].setValue(null);
    this.form.controls['class_name'].setValue(null);
    this.form.controls['weekly_schedules'].setValue([]);
  }

  onChangeYearLevel(item): void {
    this.form.controls['year_level_id'].markAsTouched();
    this.form.controls['year_level_id'].setValue(item ? +item.year_level_id : null);
    this.form.controls['year_level_name'].setValue(item ? item.year_level_name : null);

    this.form.controls['pathway_id'].markAsTouched();
    this.form.controls['pathway_id'].setValue(item ? +item.pathway_id : null);

    this.form.controls['class_id'].setValue(null);
    this.form.controls['class_name'].setValue(null);
    this.form.controls['weekly_schedules'].setValue([]);
  }

  onChangeClass(item): void {
    this.form.controls['class_id'].markAsTouched();
    this.form.controls['class_id'].setValue(item ? +item.class_id : null);
    this.form.controls['class_name'].setValue(item ? item.class_name : null);

    this.form.controls['weekly_schedules'].setValue([]);
    this.getWeeklySchedules();
  }

  onChangeSubject(item, dayIndex, scheduleIndex): void {
    this.getScheduleForm(dayIndex).value[scheduleIndex]['subject_id'] = item ? +item.subject_id : null;
    this.getScheduleForm(dayIndex).value[scheduleIndex]['subject_name'] = item ? item.subject_name : null;

    this.onValidateTime(dayIndex);
    this.onValidateIsEmptySchedule();
  }

  onChangeTeacher(item, dayIndex, scheduleIndex): void {
    this.getScheduleForm(dayIndex).value[scheduleIndex]['staff_id'] = item ? +item.staff_id : null;
    this.getScheduleForm(dayIndex).value[scheduleIndex]['staff_name'] = item ? item.staff_name : null;

    this.onValidateTime(dayIndex);
    this.onValidateIsEmptySchedule();
  }

  onChangeRoom(item, dayIndex, scheduleIndex): void {
    this.getScheduleForm(dayIndex).value[scheduleIndex]['room_id'] = item ? +item.room_id : null;
    this.getScheduleForm(dayIndex).value[scheduleIndex]['room_name'] = item ? item.room_name : null;
  }


  onChangeStartTime(item, dayIndex, scheduleIndex): void {
    this.getScheduleForm(dayIndex).value[scheduleIndex]['start_time'] = item.time;
    const startTime = this.getScheduleForm(dayIndex).value[scheduleIndex]['start_time'];
    const endTime = this.getScheduleForm(dayIndex).value[scheduleIndex]['end_time'];
    if (endTime) {

      if (startTime > endTime || endTime < startTime) {
        this.getScheduleForm(dayIndex).value[scheduleIndex]['is_time_valid'] = false;
        this.validation.is_time_valid = false;
      } else {
        this.getScheduleForm(dayIndex).value[scheduleIndex]['is_time_valid'] = true;
        this.validation.is_time_valid = true;
      }

    }

    this.onValidateTime(dayIndex);
    this.onValidateIsEmptySchedule();
  }

  onChangeEndTime(item, dayIndex, scheduleIndex): void {
    this.getScheduleForm(dayIndex).value[scheduleIndex]['end_time'] = item.time;
    const startTime = this.getScheduleForm(dayIndex).value[scheduleIndex]['start_time'];
    const endTime = this.getScheduleForm(dayIndex).value[scheduleIndex]['end_time'];
    if (startTime) {

      if (startTime > endTime || endTime < startTime) {
        this.getScheduleForm(dayIndex).value[scheduleIndex]['is_time_valid'] = false;
        this.validation.is_time_valid = false;
      } else {
        this.getScheduleForm(dayIndex).value[scheduleIndex]['is_time_valid'] = true;
        this.validation.is_time_valid = true;
      }

    }

    this.onValidateTime(dayIndex);
    this.onValidateIsEmptySchedule();
  }

  onClearStartTime(dayIndex, scheduleIndex) {
    this.getScheduleForm(dayIndex).value[scheduleIndex]['start_time'] = null;
    this.ref.detectChanges();
  }

  onClearEndTime(dayIndex, scheduleIndex) {
    this.getScheduleForm(dayIndex).value[scheduleIndex]['end_time'] = null;
    this.ref.detectChanges();
  }

  generateWeeklySchedulesForm(): void {
    for (let i = 0; i < this.days.length; i++) {
      this.getWeeklySchedulesForm().value.push({
        day_name: this.days[i].day_name,
        schedules: new FormArray([], Validators.required),
      });
      const schedulesFiltered = this.schedules.filter(j => j.day_name === this.days[i].day_name);
      for (const schedule of schedulesFiltered) {
        this.getScheduleForm(i).push(new FormGroup({
          schedule_id: new FormControl(schedule.schedule_id),
          subject_id: new FormControl(schedule.subject_id, Validators.required),
          subject_name: new FormControl(schedule.subject_name),
          staff_id: new FormControl(schedule.staff_id, Validators.required),
          staff_name: new FormControl(schedule.staff_name),
          room_id: new FormControl(schedule.room_id),
          room_name: new FormControl(schedule.room_name),
          start_time: new FormControl(moment(new Date(schedule.start_time)).format('HH:mm'), Validators.required),
          start_time_label: new FormControl(moment(new Date(schedule.start_time)).format('HH:mm'), Validators.required),
          end_time: new FormControl(moment(new Date(schedule.end_time)).format('HH:mm'), Validators.required),
          end_time_label: new FormControl(moment(new Date(schedule.end_time)).format('HH:mm'), Validators.required),
          is_time_valid: new FormControl(true),
          is_exists: new FormControl(true),
          start_time_format: new FormControl(null),
          end_time_format: new FormControl(null),
        }));
      }
    }
    this.onValidateIsEmptySchedule();
  }

  onValidateIsEmptySchedule(): void {
    for (let i = 0; i < 5; i++) {
      for (let j = 0; j < this.getScheduleForm(i).length; j++) {

        if (
          this.getScheduleForm(i).value[j].subject_id === null
          || this.getScheduleForm(i).value[j].staff_id === null
          || this.getScheduleForm(i).value[j].start_time === null
          || this.getScheduleForm(i).value[j].end_time === null
        ) {
          this.validation.is_schedule_empty = false;
          return;
        } else {
          this.validation.is_schedule_empty = true;
        }

      }
    }
  }

  onValidateTime(index): void {
    const schedules = this.getScheduleForm(index).value;
    for (let i = 0; i < schedules.length; i++) {
      for (let j = 1; j < schedules.length; j++) {
        if (schedules[j].start_time && schedules[j].end_time) {
          if (
            schedules[i].start_time === schedules[j].start_time
            || schedules[i].end_time === schedules[j].end_time
          ) {
            schedules[i].is_exists = false;
            this.validation.is_exists = false;
            return;
          } else {
            schedules[i].is_exists = true;
            this.validation.is_exists = true;
          }
        }
      }
    }
  }

  getWeeklySchedulesForm(): FormControl {
    return this.form.controls['weekly_schedules'] as FormControl;
  }

  getScheduleForm(index: number): FormArray {
    return this.getWeeklySchedulesForm().value[index]['schedules'] as FormArray;
  }

  onAddSchedule(index: number): void {
    this.getScheduleForm(index).push(new FormGroup({
      subject_id: new FormControl(null, Validators.required),
      subject_name: new FormControl(null),
      staff_id: new FormControl(null, Validators.required),
      staff_name: new FormControl(null),
      room_id: new FormControl(null),
      room_name: new FormControl(null),
      start_time: new FormControl(null, Validators.required),
      start_time_label: new FormControl(null, Validators.required),
      end_time: new FormControl(null, Validators.required),
      end_time_label: new FormControl(null, Validators.required),
      is_time_valid: new FormControl(true),
      is_exists: new FormControl(true),
      start_time_format: new FormControl(null),
      end_time_format: new FormControl(null),
    }));
  }

  onRemoveSchedule(index: number): void {
    this.getScheduleForm(index).removeAt(this.getScheduleForm(index).length - 1);
  }

  getWeeklySchedules(): void {
    this.loading.get_detail = true;

    if (this.subscribers.detail) {
      this.subscribers.detail.unsubscribe();
    }

    this.subscribers.detail = this.scheduleService.getWeeklyScheduleDetail({
      academic_year: this.form.controls['academic_year'].value,
      period_id: this.form.controls['period_id'].value,
      school_level_id: this.form.controls['school_level_id'].value,
      school_location_id: this.form.controls['school_location_id'].value,
      year_level_id: this.form.controls['year_level_id'].value,
      class_id: this.form.controls['class_id'].value,
    })
      .subscribe(res => {
        if (res.status) {
          this.schedules = res.data.slice();
          if (this.schedules === null || this.schedules.length <= 0) {
            this.validation.no_data = true;
          }
          this.generateWeeklySchedulesForm();
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.get_detail = false;
        this.ref.detectChanges();
      }, err => {
        this.loading.get_detail = false;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      });
  }

  convertData() {
    const weeklySchedules = this.form.controls['weekly_schedules'].value;
    const schedules = [];
    for (const weeklySchedule of weeklySchedules) {
      schedules.push({
        day_name: weeklySchedule.day_name,
        schedules: weeklySchedule.schedules.value,
      });
    }
    return schedules;
  }

  onClickSave(): void {

    this.convertData();

    this.loading.save = true;

    if (this.subscribers.save) {
      this.subscribers.save.unsubscribe();
    }

    this.subscribers.save = this.scheduleService
      .updateWeeklySchedule({
        academic_year: this.form.controls['academic_year'].value,
        period_id: this.form.controls['period_id'].value,
        period_name: this.form.controls['period_name'].value,
        school_level_id: this.form.controls['school_level_id'].value,
        school_level_name: this.form.controls['school_level_name'].value,
        school_location_id: this.form.controls['school_location_id'].value,
        school_location_name: this.form.controls['school_location_name'].value,
        year_level_id: this.form.controls['year_level_id'].value,
        year_level_name: this.form.controls['year_level_name'].value,
        class_id: this.form.controls['class_id'].value,
        class_name: this.form.controls['class_name'].value,
        weekly_schedules: this.convertData(),
        set_as_substitute: new FormControl(false),
      })
      .subscribe(res => {
        if (res.status) {
          this.toastr.success(code.success.data_updated, code.success.success);
          this.router.navigate(['../'], {relativeTo: this.route});
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.save = false;
        this.ref.detectChanges();
      }, err => {
        this.loading.save = false;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      });

  }

}
