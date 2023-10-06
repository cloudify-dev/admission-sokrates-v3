import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, TemplateRef, ViewChild} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {AuthService} from '../../../../@core/api/auth.service';
import {
  PERMISSION_SCHOOL_SCHEDULE_ADD,
  PERMISSION_SCHOOL_SCHEDULE_EDIT,
  PERMISSION_SCHOOL_SCHEDULE_DELETE,
  PERMISSION_SCHOOL_SCHEDULE_VIEW,
} from '../../../../@core/data/permissions';
import {saveAs} from 'file-saver';
import {code} from '../../../../@core/data/code';
import {Subject} from 'rxjs';
import {CalendarEvent, CalendarEventAction, CalendarEventTimesChangedEvent, CalendarView} from 'angular-calendar';
import {endOfDay, isSameDay, isSameMonth, startOfDay} from 'date-fns';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {ScheduleService} from '../../../../@core/api/schedule.service';
import * as moment from 'moment';
import {LocalStorageService} from '../../../../@core/utils/local-storage.service';

const colors: any = {
  red: {
    primary: '#ad2121',
    secondary: '#FAE3E3',
  },
  blue: {
    primary: '#1e90ff',
    secondary: '#D1E8FF',
  },
  yellow: {
    primary: '#e3bc08',
    secondary: '#FDF1BA',
  },
};

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

@Component({
  selector: 'skr-view-schedule-list',
  templateUrl: './view-schedule-list.component.html',
  styleUrls: ['./view-schedule-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ViewScheduleListComponent implements OnInit {

  @ViewChild('modalViewScheduleAddComponent') modalAddSchedule: TemplateRef<any>;
  @ViewChild('modalViewScheduleDetail') modalDetailSchedule: TemplateRef<any>;

  permissions = {
    add: PERMISSION_SCHOOL_SCHEDULE_ADD,
    edit: PERMISSION_SCHOOL_SCHEDULE_EDIT,
    delete: PERMISSION_SCHOOL_SCHEDULE_DELETE,
    view: PERMISSION_SCHOOL_SCHEDULE_VIEW,
  };

  subscriber = {
    delete: null,
    export_excel: null,
    schedules: null,
    save: null,
    detail: null,
  };

  loading = {
    export_excel: false,
    schedules: false,
    delete: false,
    save: false,
    save_for_current_date: false,
    save_as_weekly_schedule: false,
    detail: false,
  };

  validations = {
    time: true,
    is_exists: true,
  };

  modalData: {
    action: string;
    event: CalendarEvent;
  };

  actions: CalendarEventAction[] = [];

  externalEvents: CalendarEvent[] = [
    {
      title: 'New Schedule',
      color: colors.yellow,
      start: new Date(),
      draggable: true,
    },
  ];

  CalendarView = CalendarView;
  modalRef = null;

  paramForm: FormGroup;
  scheduleForm: FormGroup;

  schedules = null;
  schedulesDetail = null;
  detail = null;

  viewDate: Date = new Date();
  refresh: Subject<any> = new Subject();
  activeDayIsOpen: boolean = true;

  view: CalendarView = CalendarView.Month;

  isAddNewSchedule = true;

  events: CalendarEvent[] = [];

  days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  startTime = null;
  endTime = null;

  existingSchedules = [];

  constructor(
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private modal: NgbModal,
    private scheduleService: ScheduleService,
    private localStorageService: LocalStorageService,
    public authService: AuthService,
  ) { }

  ngOnInit(): void {
    this.onClearLocalStorage();
    this.initParamForm();
    this.initScheduleForm();
  }

  initParamForm(): void {
    this.paramForm = new FormGroup({
      academic_year: new FormControl(null),
      period_id: new FormControl(null),
      period_name: new FormControl(null),
      school_name: new FormControl(null),
      school_level_id: new FormControl(null),
      school_level_name: new FormControl(null),
      school_location_id: new FormControl(null),
      school_location_name: new FormControl(null),
      year_level_id: new FormControl(null),
      year_level_name: new FormControl(null),
      pathway_id: new FormControl(null),
      class_id: new FormControl(null),
      class_name: new FormControl(null),
    });
  }

  initScheduleForm(): void {
    this.scheduleForm = new FormGroup({
      sk: new FormControl(null),
      is_new_schedule: new FormControl(false, Validators.required),
      subject_id: new FormControl(null, Validators.required),
      subject_name: new FormControl(null),
      staff_id: new FormControl(null, Validators.required),
      staff_name: new FormControl(null),
      room_id: new FormControl(null),
      room_name: new FormControl(null),
      start_time: new FormControl(null, Validators.required),
      end_time: new FormControl(null, Validators.required),
      day_name: new FormControl(null),
      date: new FormControl(null),
      date_format: new FormControl(null),
      set_as_substitute: new FormControl(false),
    });
  }

  onClearLocalStorage(): void {
    this.localStorageService.removeItem('client.select_subject');
    this.localStorageService.removeItem('client.select_teacher');
  }

  onChangeAcademicYear(item): void {
    this.paramForm.controls['academic_year'].markAsTouched();
    this.paramForm.controls['academic_year'].setValue(item ? item.academic_year : null);

    this.paramForm.controls['period_id'].markAsTouched();
    this.paramForm.controls['period_id'].setValue(item ? +item.period_id : null);

    this.paramForm.controls['period_name'].setValue(item ? item.period_name : null);

    this.paramForm.controls['school_name'].setValue(null);
    this.paramForm.controls['school_location_id'].setValue(null);
    this.paramForm.controls['school_location_name'].setValue(null);
    this.paramForm.controls['school_level_id'].setValue(null);
    this.paramForm.controls['school_level_name'].setValue(null);
    this.paramForm.controls['year_level_id'].setValue(null);
    this.paramForm.controls['year_level_name'].setValue(null);
    this.paramForm.controls['pathway_id'].setValue(null);
    this.paramForm.controls['class_id'].setValue(null);
    this.paramForm.controls['class_name'].setValue(null);
  }

  onChangeSchoolLevelAndLocation(item): void {
    this.paramForm.controls['school_name'].setValue(item ? item.school_name : null);

    this.paramForm.controls['school_level_id'].markAsTouched();
    this.paramForm.controls['school_level_id'].setValue(item ? +item.school_level_id : null);

    this.paramForm.controls['school_level_name'].setValue(item ? item.school_level_name : null);

    this.paramForm.controls['school_location_id'].markAsTouched();
    this.paramForm.controls['school_location_id'].setValue(item ? +item.school_location_id : null);

    this.paramForm.controls['school_location_name'].setValue(item ? item.school_location_name : null);

    this.paramForm.controls['year_level_id'].setValue(null);
    this.paramForm.controls['year_level_name'].setValue(null);
    this.paramForm.controls['pathway_id'].setValue(null);
    this.paramForm.controls['class_id'].setValue(null);
    this.paramForm.controls['class_name'].setValue(null);
  }

  onChangeYearLevel(item): void {
    this.paramForm.controls['year_level_id'].markAsTouched();
    this.paramForm.controls['year_level_id'].setValue(item ? +item.year_level_id : null);

    this.paramForm.controls['year_level_name'].setValue(item ? item.year_level_name : null);

    this.paramForm.controls['pathway_id'].markAsTouched();
    this.paramForm.controls['pathway_id'].setValue(item ? +item.pathway_id : null);

    this.paramForm.controls['class_id'].setValue(null);
    this.paramForm.controls['class_name'].setValue(null);
  }

  onChangeClass(item): void {
    this.paramForm.controls['class_id'].markAsTouched();
    this.paramForm.controls['class_id'].setValue(item ? +item.class_id : null);

    this.paramForm.controls['class_name'].setValue(item ? item.class_name : null);
    this.getSchedules();
  }

  onChangeSubject(item): void {
    this.scheduleForm.controls['subject_id'].markAsTouched();
    this.scheduleForm.controls['subject_id'].setValue(item ? +item.subject_id : null);

    this.scheduleForm.controls['subject_name'].setValue(item ? item.subject_name : null);
  }

  onChangeTeacher(item): void {
    this.scheduleForm.controls['staff_id'].markAsTouched();
    this.scheduleForm.controls['staff_id'].setValue(item ? +item.staff_id : null);

    this.scheduleForm.controls['staff_name'].setValue(item ? item.staff_name : null);
  }

  onChangeRoom(item): void {
    this.scheduleForm.controls['room_id'].markAsTouched();
    this.scheduleForm.controls['room_id'].setValue(item ? +item.room_id : null);

    this.scheduleForm.controls['room_name'].setValue(item ? item.room_name : null);
  }

  onChangeStartTime(item): void {
    this.scheduleForm.controls['start_time'].setValue(item.time);
    this.validateTime('start_time', item.time);
    this.onValidateExistingTime();
  }

  onChangeEndTime(item): void {
    this.scheduleForm.controls['end_time'].setValue(item.time);
    this.validateTime('end_time', item.time);
    this.onValidateExistingTime();
  }

  getSchedules(): void {
    this.loading.schedules = true;

    if (this.subscriber.schedules) {
      this.subscriber.schedules.unsubscribe();
    }

    this.subscriber.schedules = this.scheduleService.getSchedules({
      academic_year: this.paramForm.controls['academic_year'].value,
      period_id: this.paramForm.controls['period_id'].value,
      school_level_id: this.paramForm.controls['school_level_id'].value,
      school_location_id: this.paramForm.controls['school_location_id'].value,
      year_level_id: this.paramForm.controls['year_level_id'].value,
      class_id: this.paramForm.controls['class_id'].value,
    })
      .subscribe(res => {
        if (res.status) {
          this.events = [];
          this.schedules = res.data.slice();
          this.generateCalendars();
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.schedules = false;
        this.ref.detectChanges();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.schedules = false;
        this.ref.detectChanges();
      });
  }

  generateCalendars(): void {
    for (const schedule of this.schedules) {
      this.events.push({
        id: schedule.schedule_id,
        start: new Date(schedule.start_time),
        end: new Date(schedule.end_time),
        title: schedule.subject_name,
        color: schedule.is_substitute_date === true ? colors.yellow : colors.blue,
        actions: this.actions,
        allDay: false,
        resizable: {
          beforeStart: true,
          afterEnd: true,
        },
        draggable: true,
      });
    }
    this.refresh.next();
  }

  onExportExcel(): void {
    if (this.subscriber.export_excel && !this.subscriber.export_excel.closed) {
      return;
    }

    this.loading.export_excel = true;
    this.subscriber.export_excel = this.scheduleService.exportToExcelSchedule(
        this.paramForm.value,
      ).subscribe(res => {
        saveAs(res, 'school-schedule.xlsx');

        this.loading.export_excel = false;
        this.ref.markForCheck();
      }, error => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.export_excel = false;
        this.ref.markForCheck();
      });
  }

  closeOpenMonthViewDay() {
    this.activeDayIsOpen = false;
  }

  onClickDay(item) {
  }

  handleEvent(action: string, event: CalendarEvent): void {
  }

  addEvent(): void {
    this.events = [
      ...this.events,
      {
        title: 'New event',
        start: startOfDay(new Date()),
        end: endOfDay(new Date()),
        color: colors.red,
        draggable: true,
        resizable: {
          beforeStart: true,
          afterEnd: true,
        },
      },
    ];
  }

  dayClicked({ date, events }: { date: Date; events: CalendarEvent[] }): void {
    // console.log('dayClicked', date, events);
    if (isSameMonth(date, this.viewDate)) {
      if (
        (isSameDay(this.viewDate, date) && this.activeDayIsOpen === true) ||
        events.length === 0
      ) {
        this.activeDayIsOpen = false;
      } else {
        this.activeDayIsOpen = true;
        this.openDetailModal(date, events);
      }
      this.viewDate = date;
    }
  }

  eventTimesChanged({
                      event,
                      newStart,
                      newEnd,
                    }: CalendarEventTimesChangedEvent): void {
    this.events = this.events.map((iEvent) => {
      if (iEvent === event) {
        // console.log(event);
        return {
          ...event,
          start: newStart,
          end: newEnd,
        };
      }
      return iEvent;
    });
    this.handleEvent('Dropped or resized', event);
  }

  setView(view: CalendarView) {
    this.view = view;
  }

  eventDropped({event, newStart}: CalendarEventTimesChangedEvent): void {
    if (
      DAYS[(new Date(newStart)).getDay()] === DAYS[0]
      || DAYS[(new Date(newStart)).getDay()] === DAYS[6]
    ) {
      this.toastr.danger('Cannot Add Schedule On This Date!', code.error.error);
      return;
    }

    this.scheduleForm.controls['date_format'].setValue(moment(new Date(newStart)).format('dddd, MMM Do YYYY'));
    this.scheduleForm.controls['date'].setValue(new Date(newStart));
    this.scheduleForm.controls['day_name'].setValue(moment(new Date(newStart)).format('dddd'));
    this.openAddNewScheduleModal(true, null);
    this.isAddNewSchedule = true;
    this.scheduleForm.controls['is_new_schedule'].setValue(true);
  }

  openDetailModal(date, events) {
    this.schedulesDetail = [];
    for (const event of events) {
      const index = this.schedules.findIndex(i => i.schedule_id === event.id);
      if (index >= 0) {
        this.schedules[index].start_time_format = moment(new Date(this.schedules[index].start_time)).format('HH:mm');
        this.schedules[index].end_time_format = moment(new Date(this.schedules[index].end_time)).format('HH:mm');
        this.schedulesDetail.push(this.schedules[index]);
      }
    }
    this.modalRef = this.modal.open(this.modalDetailSchedule, {size: 'xl'});
  }

  validateTime(tag: string, time): void {
    if (tag === 'start_time') this.startTime = time;
    else this.endTime = time;

    if (this.startTime > this.endTime || this.endTime < this.startTime) {
      this.validations.time = false;
      return;
    }

    this.validations.time = true;
  }

  getScheduleDetail(item): void {
    this.loading.detail = true;

    if (this.subscriber.detail) {
      this.subscriber.detail.unsubscribe();
    }

    this.subscriber.detail = this.scheduleService
      .getScheduleDetail(
        item.schedule_id,
        {
          academic_year: this.paramForm.controls['academic_year'].value,
          period_id: this.paramForm.controls['period_id'].value,
          school_level_id: this.paramForm.controls['school_level_id'].value,
          school_location_id: this.paramForm.controls['school_location_id'].value,
          year_level_id: this.paramForm.controls['year_level_id'].value,
          class_id: this.paramForm.controls['class_id'].value,
          day_name: item.day_name,
        },
      )
      .subscribe(res => {
        if (res.status) {
          this.validations.is_exists = true;
          this.onClearScheduleFormValue();
          this.patchScheduleFormValue(res.data);
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.detail = false;
        this.ref.detectChanges();
      }, err => {
        this.loading.detail = false;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      });
  }

  onClearScheduleFormValue(): void {
    this.startTime = null;
    this.endTime = null;
    this.scheduleForm.patchValue({
      sk: null,
      is_new_schedule: false,
      subject_id: null,
      subject_name: null,
      staff_id: null,
      staff_name: null,
      room_id: null,
      room_name: null,
      start_time: null,
      end_time: null,
      day_name: null,
      date: null,
      set_as_substitute: null,
    });
  }

  patchScheduleFormValue(data: any): void {
    this.scheduleForm.patchValue({
      sk: data.sk,
      is_new_schedule: false,
      subject_id: data.subject_id,
      subject_name: data.subject_name,
      staff_id: data.staff_id,
      staff_name: data.staff_name,
      room_id: data.room_id,
      room_name: data.room_name,
      start_time: new Date(data.start_time),
      end_time: new Date(data.end_time),
      day_name: data.day_name,
      date: new Date(data.date),
      date_format: moment(new Date(data.date)).format('dddd, MMM Do YYYY'),
      set_as_substitute: data.is_substitute_date,
    });
  }

  openAddNewScheduleModal(isAddNewSchedule: boolean, item) {
    if (isAddNewSchedule === false) {
      this.getScheduleDetail(item);
    }
    this.isAddNewSchedule = isAddNewSchedule;
    this.scheduleForm.controls['is_new_schedule'].setValue(isAddNewSchedule);
    this.modalRef = this.modal.open(this.modalAddSchedule, {size: 'md'});
  }

  onCheckSetAsSubstitute(item): void {
    if (this.isAddNewSchedule === true) {
      if (this.scheduleForm.controls['start_time'].value && this.scheduleForm.controls['end_time'].value) {
        this.validations.is_exists = !!item;
        if (this.existingSchedules.length === 0) {
          this.validations.is_exists = true;
        }
      }
    }
  }

  onValidateExistingTime(): void {
    if (this.scheduleForm.controls['start_time'].value && this.scheduleForm.controls['end_time'].value) {
      const schedulesFilter = this.schedules.filter(i =>
        i.day_name === this.scheduleForm.controls['day_name'].value
        && moment(new Date(i.start_time)).format('HH:mm') >= moment(new Date(this.scheduleForm.controls['start_time'].value)).format('HH:mm')
        && moment(new Date(i.end_time)).format('HH:mm') <= moment(new Date(this.scheduleForm.controls['end_time'].value)).format('HH:mm'));

      this.existingSchedules = schedulesFilter;

      if (schedulesFilter.length > 0) {
        this.validations.is_exists = false;
        this.validations.is_exists = !!this.scheduleForm.controls['set_as_substitute'].value;
        return;
      }

      this.validations.is_exists = true;
    }
  }

  onClickSave(): void {
    this.loading.save = true;

    if (this.subscriber.save) {
      this.subscriber.save.unsubscribe();
    }

    const params = {
      ...this.paramForm.value,
      ...this.scheduleForm.value,
      existing_schedules: this.existingSchedules,
    };

    params.start_time = new Date(`${new Date(this.scheduleForm.controls['date'].value).toDateString()} ${new Date(this.scheduleForm.controls['start_time'].value).toTimeString()}`);
    params.end_time = new Date(`${new Date(this.scheduleForm.controls['date'].value).toDateString()} ${new Date(this.scheduleForm.controls['end_time'].value).toTimeString()}`);

    params.existing_schedules = params.existing_schedules
      .filter(i => new Date(i.date).toDateString() === new Date(this.scheduleForm.controls['date'].value).toDateString());

    this.subscriber.save = this.scheduleService
      .updateSchedule({...params})
      .subscribe(res => {
        if (res.status) {
          this.toastr.success(code.success.data_saved, code.success.success);
          this.getSchedules();
          this.onClearScheduleFormValue();
          this.modalRef.close();
          this.onClearLocalStorage();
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

  onClickSaveForCurrentDateOnly(): void {
    this.loading.save_for_current_date = true;

    if (this.subscriber.save) {
      this.subscriber.save.unsubscribe();
    }

    const params = {
      ...this.paramForm.value,
      ...this.scheduleForm.value,
      existing_schedules: this.existingSchedules,
    };

    params.start_time = new Date(`${new Date(this.scheduleForm.controls['date'].value).toDateString()} ${new Date(this.scheduleForm.controls['start_time'].value).toTimeString()}`);
    params.end_time = new Date(`${new Date(this.scheduleForm.controls['date'].value).toDateString()} ${new Date(this.scheduleForm.controls['end_time'].value).toTimeString()}`);

    params.existing_schedules = params.existing_schedules
      .filter(i => new Date(i.date).toDateString() === new Date(this.scheduleForm.controls['date'].value).toDateString());

    this.subscriber.save = this.scheduleService
      .createSchedule({
        ...params,
        is_weekly_schedule: false,
      })
      .subscribe(res => {
        if (res.status) {
          this.toastr.success(code.success.data_saved, code.success.success);
          this.getSchedules();
          this.onClearScheduleFormValue();
          this.modalRef.close();
          this.onClearLocalStorage();
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.save_for_current_date = false;
        this.ref.detectChanges();
      }, err => {
        this.loading.save_for_current_date = false;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      });
  }

  onClickSaveAsWeeklySchedule(): void {
    this.loading.save_as_weekly_schedule = true;

    if (this.subscriber.save) {
      this.subscriber.save.unsubscribe();
    }

    const params = {
      ...this.paramForm.value,
      ...this.scheduleForm.value,
      existing_schedules: this.existingSchedules,
    };

    params.start_time = new Date(`${new Date(this.scheduleForm.controls['date'].value).toDateString()} ${new Date(this.scheduleForm.controls['start_time'].value).toTimeString()}`);
    params.end_time = new Date(`${new Date(this.scheduleForm.controls['date'].value).toDateString()} ${new Date(this.scheduleForm.controls['end_time'].value).toTimeString()}`);

    this.subscriber.save = this.scheduleService
      .createSchedule({
        ...params,
        is_weekly_schedule: true,
      })
      .subscribe(res => {
        if (res.status) {
          this.toastr.success(code.success.data_saved, code.success.success);
          this.getSchedules();
          this.onClearScheduleFormValue();
          this.modalRef.close();
          this.onClearLocalStorage();
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.save_as_weekly_schedule = false;
        this.ref.detectChanges();
      }, err => {
        this.loading.save_as_weekly_schedule = false;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      });
  }

  onClickDelete(sk: string): void {
    this.loading.delete = true;

    if (this.subscriber.delete) {
      this.subscriber.delete.unsubscribe();
    }

    this.subscriber.delete = this.scheduleService
      .deleteSchedule(encodeURIComponent(sk))
      .subscribe(res => {
        if (res.status) {
          this.toastr.success(code.success.data_deleted, code.success.success);
          this.getSchedules();
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.delete = false;
        this.ref.detectChanges();
      }, err => {
        this.loading.delete = false;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      });
  }

}
