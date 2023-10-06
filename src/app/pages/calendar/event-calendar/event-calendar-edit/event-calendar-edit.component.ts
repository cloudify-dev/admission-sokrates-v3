import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {DateService} from '../../../../@core/api/date.service';
import {code} from '../../../../@core/data/code';
import * as moment from 'moment';

@Component({
  selector: 'skr-event-calendar-edit',
  templateUrl: './event-calendar-edit.component.html',
  styleUrls: ['./event-calendar-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EventCalendarEditComponent implements OnInit {

  loading = {
    init: false,
    save: false,
  };

  subscriber = {
    save: null,
    init: null,
  };

  validation = {
    participants: true,
  };

  participants = [
    {
      participant_name: 'Parent',
      is_checked: false,
    },
    {
      participant_name: 'Student',
      is_checked: false,
    },
    {
      participant_name: 'Staff',
      is_checked: false,
    },
  ];

  form: FormGroup;
  error = null;
  allParticipantsChecked = false;
  eventCalendarId = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private dateService: DateService,
  ) { }

  ngOnInit(): void {
    this.getParams();
    this.initForm();
  }

  getParams(): void {
    this.route.params
      .subscribe(params => {
        this.eventCalendarId = params.event_calendar_id;
        this.getEventCalendarDetail();
      });
  }

  initForm(): void {
    this.form = new FormGroup({
      academic_year: new FormControl(null, Validators.required),
      period_id: new FormControl(null, Validators.required),
      period_name: new FormControl(null, Validators.required),
      school_level_id: new FormControl(null, Validators.required),
      school_level_name: new FormControl(null, Validators.required),
      school_location_id: new FormControl(null, Validators.required),
      year_level_id: new FormControl(null, Validators.required),
      year_level_name: new FormControl(null, Validators.required),
      event_calendar_id: new FormControl(null, Validators.required),
      event_name: new FormControl(null, Validators.required),
      event_category_id: new FormControl(null, Validators.required),
      event_category_name: new FormControl(null, Validators.required),
      rgb_hex: new FormControl(null, Validators.required),
      event_start_date: new FormControl(null, Validators.required),
      event_start_date_label: new FormControl(null, Validators.required),
      event_end_date: new FormControl(null, Validators.required),
      event_end_date_label: new FormControl(null, Validators.required),
      is_all_participant_checked: new FormControl(false, Validators.required),
      staff_participant: new FormControl(false),
      student_participant: new FormControl(false),
      parent_participant: new FormControl(false),
      participants: new FormControl([]),
      event_description: new FormControl(null),
      is_school_attendance: new FormControl(false),
      is_excul_attendance: new FormControl(false),
    });
  }

  getEventCalendarDetail(): void {
    if (this.subscriber.init) {
      this.subscriber.init.unsubscribe();
    }

    this.loading.init = true;
    this.subscriber.init =
      this
        .dateService
        .getEventCalendarDetail(this.eventCalendarId)
        .subscribe(res => {
          if (res.status) {
            this.form.patchValue({
              academic_year: res.data.academic_year,
              period_id: res.data.period_id,
              period_name: res.data.period_name,
              school_level_id: res.data.school_level_id,
              school_level_name: res.data.school_level_name,
              school_location_id: res.data.school_location_id,
              year_level_id: res.data.year_level_id,
              year_level_name: res.data.year_level_name,

              event_calendar_id: res.data.event_calendar_id,
              event_name: res.data.event_name,
              event_description: res.data.event_description,
              event_start_date: new Date(res.data.event_start_date),
              event_start_date_label: moment(new Date(res.data.event_start_date)).format('MMM, DD yyyy'),
              event_end_date: new Date(res.data.event_end_date),
              event_end_date_label: moment(new Date(res.data.event_end_date)).format('MMM, DD yyyy'),

              event_category_id: res.data.event_category_id,
              event_category_name: res.data.event_category_name,
              rgb_hex: res.data.rgb_hex,

              student_participant: res.data.student_participant,
              staff_participant: res.data.staff_participant,
              parent_participant: res.data.parent_participant,

              is_school_attendance: res.data.is_school_attendance,
              is_excul_attendance: res.data.is_excul_attendance,
            });
            this.validateCheckAllParticipant();
          } else {
            this.error = res.message;
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.init = false;
          this.ref.detectChanges();
        }, err => {
          this.loading.init = false;
          this.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
  }

  onChangeStartDate(item): void {
    this.form.get('event_start_date').setValue(item || null);
    this.form.get('event_start_date_label').setValue(moment(new Date(item)).format('MMM, DD yyyy') || null);
  }

  onChangeEndDate(item): void {
    this.form.get('event_end_date').setValue(item || null);
    this.form.get('event_end_date_label').setValue(moment(new Date(item)).format('MMM, DD yyyy') || null);
  }

  onChangeEventCategory(item): void {
    this.form.get('event_category_id').markAsTouched();
    this.form.get('event_category_id').setValue(item ? item.event_category_id : null);

    this.form.get('event_category_name').setValue(item ? item.event_category_name : null);
    this.form.get('rgb_hex').setValue(item ? item.rgb_hex : null);
  }

  onChangeToggleAttendance(item): void {
    this.form.get('is_school_attendance').setValue(item);
  }

  onChangeToggleExcul(item): void {
    this.form.get('is_excul_attendance').setValue(item);
  }

  validateCheckAllParticipant(): void {
    this.participants[0].is_checked = this.form.get('parent_participant').value;
    this.participants[1].is_checked = this.form.get('student_participant').value;
    this.participants[2].is_checked = this.form.get('staff_participant').value;

    const checked = this.participants.filter(i => i.is_checked === true);
    this.form.get('participants').setValue(this.participants);
    this.allParticipantsChecked = checked.length === this.participants.length;
  }

  onCheckAllParticipant(item): void {
    this.participants.forEach(i => i.is_checked = item);
    this.validateParticipants();
  }

  onCheckParticipant(item, index): void {
    this.participants[index].is_checked = item;
    this.validateParticipants();
  }

  validateParticipants(): void {
    const valid = this.participants.filter(i => i.is_checked).length;
    this.allParticipantsChecked = valid === this.participants.length;
    if (valid === 0) {
      this.validation.participants = false;
      return;
    }

    this.validation.participants = true;
  }

  validateDate(): boolean {
    const startDate = this.form.value.event_start_date;
    const endDate = this.form.value.event_end_date;

    return startDate > endDate || endDate < startDate;
  }

  onSubmit(): void {

    for (const participant of this.participants) {
      if (participant.participant_name === 'Staff') {
        this.form.get('staff_participant').setValue(participant.is_checked);
      } else if (participant.participant_name === 'Parent') {
        this.form.get('parent_participant').setValue(participant.is_checked);
      } else if (participant.participant_name === 'Student') {
        this.form.get('student_participant').setValue(participant.is_checked);
      }
    }

    this.form.get('participants').setValue(this.participants);

    if (this.subscriber.save) {
      this.subscriber.save.unsubscribe();
    }

    this.loading.save = true;
    this.subscriber.save =
      this
        .dateService
        .updateEventCalendar(
          this.eventCalendarId,
          this.form.value,
        )
        .subscribe(res => {
          if (res.status) {
            this.toastr.success(code.success.data_updated, code.success.success);
            this.router.navigate(['../../'], {relativeTo: this.route});
          } else {
            this.error = res.message;
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.save = false;
          this.ref.detectChanges();
        }, err => {
          this.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.save = false;
          this.ref.detectChanges();
        });
  }

}
