import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import Swal from 'sweetalert2';
import {ScheduleService} from '../../../../@core/api/schedule.service';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-view-schedule-add',
  templateUrl: './view-schedule-add.component.html',
  styleUrls: ['./view-schedule-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ViewScheduleAddComponent implements OnInit {

  loading = {
    get_detail: false,
    get_list: false,
    save: false,
  };

  form: FormGroup;

  days = [
    {day_name: 'Monday'},
    {day_name: 'Tuesday'},
    {day_name: 'Wednesday'},
    {day_name: 'Thursday'},
    {day_name: 'Friday'},
  ];

  subscribers = {
    detail: null,
    save: null,
    list: null,
  };

  validations = {
    is_exists: true,
    is_time_valid: true,
    is_schedule_empty: false,
  };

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
      is_replaced_old_schedules: new FormControl(false),
      set_as_substitute: new FormControl(false),
    });
  }

  getWeeklySchedulesForm(): FormControl {
    return this.form.controls['weekly_schedules'] as FormControl;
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
    this.onValidateIsEmptySchedule();
  }

  onChangeTeacher(item, dayIndex, scheduleIndex): void {
    this.getScheduleForm(dayIndex).value[scheduleIndex]['staff_id'] = item ? +item.staff_id : null;
    this.getScheduleForm(dayIndex).value[scheduleIndex]['staff_name'] = item ? item.staff_name : null;
    this.onValidateIsEmptySchedule();
  }

  onChangeRoom(item, dayIndex, scheduleIndex): void {
    this.getScheduleForm(dayIndex).value[scheduleIndex]['room_id'] = item ? +item.room_id : null;
    this.getScheduleForm(dayIndex).value[scheduleIndex]['room_name'] = item ? item.room_name : null;
  }

  onChangeStartTime(item, dayIndex, scheduleIndex): void {
    this.getScheduleForm(dayIndex).value[scheduleIndex]['start_time'] = new Date(item.time).toTimeString();
    const startTime = this.getScheduleForm(dayIndex).value[scheduleIndex]['start_time'];
    const endTime = this.getScheduleForm(dayIndex).value[scheduleIndex]['end_time'];
    if (startTime && endTime) {

      if (startTime > endTime || endTime < startTime) {
        this.getScheduleForm(dayIndex).value[scheduleIndex]['is_time_valid'] = false;
        this.validations.is_time_valid = false;
      } else {
        this.getScheduleForm(dayIndex).value[scheduleIndex]['is_time_valid'] = true;
        this.validations.is_time_valid = true;
      }

    }
    this.onValidateTime(dayIndex);
    this.onValidateIsEmptySchedule();
  }

  onChangeEndTime(item, dayIndex, scheduleIndex): void {
    this.getScheduleForm(dayIndex).value[scheduleIndex]['end_time'] = new Date(item.time).toTimeString();
    const startTime = this.getScheduleForm(dayIndex).value[scheduleIndex]['start_time'];
    const endTime = this.getScheduleForm(dayIndex).value[scheduleIndex]['end_time'];
    if (startTime && endTime) {

      if (startTime > endTime || endTime < startTime) {
        this.getScheduleForm(dayIndex).value[scheduleIndex]['is_time_valid'] = false;
        this.validations.is_time_valid = false;
      } else {
        this.getScheduleForm(dayIndex).value[scheduleIndex]['is_time_valid'] = true;
        this.validations.is_time_valid = true;
      }

    }
    this.onValidateTime(dayIndex);
    this.onValidateIsEmptySchedule();
  }

  onValidateTime(index): void {
    const schedules = this.getScheduleForm(index).value;
    for (let i = 0; i < schedules.length; i++) {
      for (let j = i + 1; j < schedules.length; j++) {
        if (schedules[j].start_time && schedules[j].end_time) {
          if (schedules[i].start_time >= schedules[j].start_time && schedules[i].end_time <= schedules[j].end_time) {
            schedules[i].is_exists = false;
            this.validations.is_exists = false;
            return;
          } else {
            schedules[i].is_exists = true;
            this.validations.is_exists = true;
          }
        }
      }
    }
  }

  getWeeklySchedules(): void {
    this.loading.get_detail = true;

    if (this.subscribers.detail) {
      this.subscribers.detail.unsubscribe();
    }

    this.subscribers.detail = this.scheduleService.getSchedules({
      academic_year: this.form.controls['academic_year'].value,
      period_id: this.form.controls['period_id'].value,
      school_level_id: this.form.controls['school_level_id'].value,
      school_location_id: this.form.controls['school_location_id'].value,
      year_level_id: this.form.controls['year_level_id'].value,
      class_id: this.form.controls['class_id'].value,
    })
      .subscribe(res => {
        if (res.status) {
          const data = res.data.slice();

          if (data.length > 0) {
            Swal.fire({
              icon: 'warning',
              title: 'Are you sure want to replaced this schedule?',
              showCancelButton: true,
              showCloseButton: true,
              confirmButtonText: 'OK',
              cancelButtonColor: '#d33',
              confirmButtonColor: '#3085d6',
              allowOutsideClick: false,
            }).then(result => {
              if (result.isConfirmed) {
                this.generateWeeklySchedulesForm();
                this.form.controls['is_replaced_old_schedules'].setValue(true);
                this.ref.detectChanges();
              } else {
                this.router.navigate(['../'], {relativeTo: this.route});
              }
            });
          } else {
            this.generateWeeklySchedulesForm();
          }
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

  generateWeeklySchedulesForm(): void {
    for (let i = 0; i < this.days.length; i++) {
      this.getWeeklySchedulesForm().value.push({
        day_name: this.days[i].day_name,
        schedules: new FormArray([
          new FormGroup({
            subject_id: new FormControl(null, Validators.required),
            subject_name: new FormControl(null),
            staff_id: new FormControl(null, Validators.required),
            staff_name: new FormControl(null),
            room_id: new FormControl(null),
            room_name: new FormControl(null),
            start_time: new FormControl(null, Validators.required),
            end_time: new FormControl(null, Validators.required),
            is_time_valid: new FormControl(true),
            is_exists: new FormControl(true),
          }),
        ], Validators.required),
      });
    }
    this.onValidateIsEmptySchedule();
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
      end_time: new FormControl(null, Validators.required),
      is_time_valid: new FormControl(true),
      is_exists: new FormControl(true),
    }));
  }

  onRemoveSchedule(index: number): void {
    this.getScheduleForm(index).removeAt(this.getScheduleForm(index).length - 1);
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
          this.validations.is_schedule_empty = false;
          return;
        } else {
          this.validations.is_schedule_empty = true;
        }

      }
    }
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
    this.loading.save = true;

    if (this.subscribers.save) {
      this.subscribers.save.unsubscribe();
    }

    this.subscribers.save = this.scheduleService
      .createWeeklySchedule({
        academic_year: this.form.controls['academic_year'].value,
        period_id: this.form.controls['period_id'].value,
        period_name: this.form.controls['period_name'].value,
        school_name: this.form.controls['school_name'].value,
        school_level_id: this.form.controls['school_level_id'].value,
        school_level_name: this.form.controls['school_level_name'].value,
        school_location_id: this.form.controls['school_location_id'].value,
        school_location_name: this.form.controls['school_location_name'].value,
        year_level_id: this.form.controls['year_level_id'].value,
        year_level_name: this.form.controls['year_level_name'].value,
        class_id: this.form.controls['class_id'].value,
        class_name: this.form.controls['class_name'].value,
        is_replaced_old_schedules: this.form.controls['is_replaced_old_schedules'].value,
        weekly_schedules: this.convertData(),
      })
      .subscribe(res => {
        if (res.status) {
          this.toastr.success(code.success.data_saved, code.success.success);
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
