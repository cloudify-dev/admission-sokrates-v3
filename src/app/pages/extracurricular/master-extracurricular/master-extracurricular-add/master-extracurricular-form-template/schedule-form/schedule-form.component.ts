import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {Subscription} from 'rxjs';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../../../@core/data/code';
import * as moment from 'moment';
import {debounceTime} from 'rxjs/operators';
import {ExtracurricularService} from '../../../../../../@core/api/extracurricular.service';
import {PersonnelService} from '../../../../../../@core/api/personnel.service';
import {DateService} from '../../../../../../@core/api/date.service';

@Component({
  selector: 'skr-schedule-form',
  templateUrl: './schedule-form.component.html',
  styleUrls: ['./schedule-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScheduleFormComponent implements OnInit {

  @ViewChild('tableExtracurricularCoachList') tableCoach: any;
  @ViewChild('tableExtracurricularSupervisorList') tableSupervisor: any;

  @Output()
  onNext = new EventEmitter();

  loading = {
    coaches: false,
    supervisors: false,
    sessions: false,
    schooldays: false,
  };

  validation = {
    time: true,
    date: true,
  };

  subscriber = {
    sessions: null,
    schooldays: null,
    coaches: null,
    supervisors: null,
  };

  schoolDays = [];
  supervisors = [];
  coaches = [];

  schedules = [];

  startDate = null;
  endDate = null;
  maxRegistrationDate = null;
  error = null;
  disable = true;

  schedule: FormGroup;

  searchSupervisor: FormControl = new FormControl(null);
  searchSubscription: Subscription;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private exculService: ExtracurricularService,
    private personnelService: PersonnelService,
    private dateService: DateService,
    private ref: ChangeDetectorRef,
  ) {
  }

  ngOnInit(): void {
    this.initScheduleForm();
    this.getSchooldays();
  }

  initScheduleForm(): void {
    this.schedule = new FormGroup({
      academic_year: new FormControl(null, Validators.required),
      period_id: new FormControl(null, Validators.required),
      school_level_id: new FormControl(null, Validators.required),
      school_location_id: new FormControl(null,  Validators.required),
      excul_category_id: new FormControl(null,  Validators.required),
      extracurricular_name: new FormControl(null,  Validators.required),
      extracurricular_description: new FormControl(null,  Validators.required),
      schedules: new FormArray([]),
      start_date: new FormControl(null,  Validators.required),
      end_date: new FormControl(null,  Validators.required),
      label_sessions: new FormControl({value: 0, disabled: true}),
      sessions: new FormControl(null),
      max_registration_date: new FormControl(null,  Validators.required),
      has_coach: new FormControl(false),
      has_supervisor: new FormControl(false),
      supervisors: new FormControl([]),
      coaches: new FormControl([]),
    });
  }

  getSchooldays(): void {
    if (this.subscriber.schooldays) {
      this.subscriber.schooldays.unsubscribe();
    }

    this.loading.schooldays = true;
    this.subscriber.schooldays =
      this.dateService
        .getSchoolDays()
        .subscribe(res => {
          if (res.status) {
            this.schoolDays = res.data;
            this.schoolDays.forEach(i => i.checked = false);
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

  getExtracurricularSupervisors(schoolLocationId): void {
    if (this.subscriber.supervisors) {
      this.subscriber.supervisors.unsubscribe();
    }

    this.loading.supervisors = true;
    this.subscriber.supervisors =
      this
        .personnelService
        .getSupervisorListFiltered({
          search: this.searchSupervisor.value,
          school_location_id: +schoolLocationId,
        })
        .subscribe(response => {
          if (response.status) {
            this.supervisors = response.data;
          } else {
            this.error = response.message;
            this.toastr.danger(this.error);
          }
          this.loading.supervisors = false;
          this.ref.detectChanges();
        }, error => {
          this.error = code.error.internal_server_error;
          this.toastr.danger(this.error);
          this.loading.supervisors = false;
          this.ref.detectChanges();
        });
  }

  getExtracurricularCoaches(schoolLocationId): void {
    if (this.subscriber.coaches) {
      this.subscriber.coaches.unsubscribe();
    }

    this.loading.coaches = true;
    this.subscriber.coaches =
      this
        .exculService
        .selectCoaches({
          school_location_id: +schoolLocationId,
        })
        .subscribe(response => {
          if (response.status) {
            this.coaches = response.data;
          } else {
            this.toastr.danger(response.message, code.error.error);
          }
          this.loading.coaches = false;
          this.ref.detectChanges();
        }, error => {
          this.loading.coaches = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
  }

  sessionCount(): void {
    this.onValidateDate();
    if (this.schedule.controls['start_date'].value && this.schedule.controls['end_date'].value) {
      if (this.subscriber.sessions) {
        this.subscriber.sessions.unsubscribe();
      }

      const params = {
        academic_year: this.schedule.controls['academic_year'].value,
        school_location_id: this.schedule.controls['school_location_id'].value,
        start_date: this.schedule.controls['start_date'].value,
        end_date: this.schedule.controls['end_date'].value,
        schoolday_ids: encodeURIComponent(this.schedule.value.schedules.map(i => +i.schoolday_id)),
      };

      this.loading.sessions = true;
      this.subscriber.sessions =
        this
          .exculService
          .masterExtracurricularSessions(params)
          .subscribe(res => {
          if (res.status) {
            const data = res.data;
            this.schedule.controls['label_sessions'].setValue(data.length);
            this.schedule.controls['sessions'].setValue(data.length);
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.sessions = false;
          this.ref.detectChanges();
        }, err => {
          this.loading.sessions = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
    }
  }

  onChangeAcademicYear(item): void {
    if (!item) {
      this.schedule.controls['school_location_id'].setValue(null);
      this.schedule.controls['school_level_id'].setValue(null);
    }

    this.schedule.controls['academic_year'].markAsTouched();
    this.schedule.controls['academic_year'].setValue(item ? item.academic_year : null);
    this.schedule.controls['period_id'].setValue(item ? +item.period_id : null);

    this.schedule.controls['school_level_id'].setValue(null);
    this.schedule.controls['school_location_id'].setValue(null);
  }

  onChangeSchoolLevelAndLocation(item): void {
    if (!item) {
      this.disable = true;
      this.onResetSupervisorsAndCoaches();
      return;
    }
    this.schedule.controls['school_level_id'].markAsTouched();
    this.schedule.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.schedule.controls['school_location_id'].markAsTouched();
    this.schedule.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.disable = false;
    this.onResetSupervisorsAndCoaches();
    this.getExtracurricularSupervisors(item.school_location_id);
    this.getExtracurricularCoaches(item.school_location_id);
    this.onSearchSupervisor(item);
  }

  onSearchSupervisor(item): void {
    if (this.searchSubscription) {
      this.searchSubscription.unsubscribe();
    }

    this.searchSubscription = this.searchSupervisor.valueChanges
      .pipe(debounceTime(1000))
      .subscribe(res => {
        this.getExtracurricularSupervisors(item.school_location_id);
      });
  }

  onResetSupervisorsAndCoaches(): void {
    this.supervisors = [];
    this.coaches = [];
  }

  onChangeExculCategory(item): void {
    this.schedule.controls['excul_category_id'].setValue(item ? +item.category_id : null);
  }

  onChangeStartDate(item): void {
    this.startDate = moment(new Date(item)).format('MMM DD, YYYY');
    this.schedule.controls['start_date'].setValue(item);
    this.sessionCount();
  }

  onChangeEndDate(item): void {
    this.endDate = moment(new Date(item)).format('MMM DD, YYYY');
    this.schedule.controls['end_date'].setValue(item);
    this.sessionCount();
  }

  onChangeMaxRegistrationDate(item): void {
    this.maxRegistrationDate = moment(new Date(item)).format('MMM DD, YYYY');
    this.schedule.controls['max_registration_date'].setValue(item);
  }

  onCheckSchoolDay(item: boolean, index: number): void {
    const scheduleIndex = this.schedules.findIndex(i => i.schoolday_id === this.schoolDays[index].schoolday_id);
    if (scheduleIndex === -1) {
      this.onGetExculSchedules().push(this.onNewExculSchedules(this.schoolDays[index]));
      this.schedules.push(this.schoolDays[index]);
      this.sessionCount();
      return;
    }

    this.onGetExculSchedules().removeAt(scheduleIndex);
    this.schedules.splice(scheduleIndex, 1);
    this.sessionCount();
  }

  checkSupervisor(checked: boolean) {
    this.schedule.controls['has_supervisor'].setValue(checked);
  }

  checkCoach(checked: boolean) {
    this.schedule.controls['has_coach'].setValue(checked);
  }

  onValidateDate(): void {
    if (this.schedule.controls['start_date'].value && this.schedule.controls['end_date'].value) {
      const startDate = moment(this.schedule.controls['start_date'].value, 'YYYY-MM-DD');
      const endDate = moment(this.schedule.controls['end_date'].value, 'YYYY-MM-DD');

      if (startDate && endDate) {

        if (startDate > endDate || endDate < startDate) {
          this.validation.date = false;
        } else {

          this.validation.date = true;
          if (this.schedule.controls['max_registration_date'].value) {
            const maxRegistrationDate = moment(this.schedule.controls['max_registration_date'].value, 'YYYY-MM-DD');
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

  onValidateTime(index): void {
    const startTime = moment(this.onGetExculSchedules().at(index).get('start_time').value).format('HH:mm');
    const endTime = moment(this.onGetExculSchedules().at(index).get('end_time').value).format('HH:mm');

    if (startTime > endTime || endTime < startTime) this.validation.time = false;
    else this.validation.time = true;
  }

  onSelectCoach(item, index): void {
    const coaches = this.schedule.controls['coaches'].value;

    const coachIndex = coaches.findIndex(i => i.coach_id === this.coaches[index].coach_id);
    if (coachIndex === -1) {
      coaches.push(this.coaches[index]);
      return;
    }

    coaches.splice(coachIndex, 1);
  }

  onSelectSupervisor(item, index): void {
    const supervisors = this.schedule.controls['supervisors'].value;

    const supervisorIndex = supervisors.findIndex(i => i.staff_id === this.supervisors[index].staff_id);
    if (supervisorIndex === -1) {
      supervisors.push(this.supervisors[index]);
      return;
    }

    supervisors.splice(supervisorIndex, 1);
  }

  onNewExculSchedules(schoolday: any): FormGroup {
    return new FormGroup({
      'excul_schedule_id': new FormControl( null),
      'schoolday_id': new FormControl(schoolday.schoolday_id),
      'schoolday_name': new FormControl(schoolday.schoolday_name),
      'start_time': new FormControl(null, Validators.required),
      'end_time': new FormControl(null, Validators.required),
      'venue': new FormControl(null),
      'equipment': new FormControl(null),
    });
  }

  onGetExculSchedules(): FormArray {
    return (this.schedule.controls['schedules']) as FormArray;
  }

  onPopExculSchedules(index: number): void {
    this.onGetExculSchedules().removeAt(index);
  }

  onCancel(): void {
    this.router.navigate(['.'], {relativeTo: this.route.parent});
  }

  onClickNext(): void {
    this.onNext.emit(this.schedule.value);
  }

}
