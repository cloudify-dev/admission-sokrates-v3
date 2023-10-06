import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {LocalStorageService} from '../../../../@core/utils/local-storage.service';
import {AcademicService} from '../../../../@core/api/academic.service';
import {code} from '../../../../@core/data/code';
import {DateService} from '../../../../@core/api/date.service';
import * as moment from 'moment';

@Component({
  selector: 'skr-event-calendar-add',
  templateUrl: './event-calendar-add.component.html',
  styleUrls: ['./event-calendar-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EventCalendarAddComponent implements OnInit {

  loading = {
    save: false,
    year_levels: false,
  };

  subscriber = {
    save: null,
    year_levels: null,
  };

  validation = {
    year_levels: false,
    participants: false,
  };

  allYearLevelsChecked = false;
  allParticipantsChecked = false;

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

  yearLevels = [];

  form: FormGroup;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private localStorageService: LocalStorageService,
    private academicService: AcademicService,
    private dateService: DateService,
  ) { }

  ngOnInit(): void {
    this.onClearLocalStorage();
    this.initForm();
  }

  onClearLocalStorage(): void {
    this.localStorageService.removeItem('client.select-academic-year');
    this.localStorageService.removeItem('client.select_school_level_and_location_filtered');
  }

  initForm(): void {
    this.form = new FormGroup({
      academic_year: new FormControl(null, Validators.required),
      period_id: new FormControl(null, Validators.required),
      period_name: new FormControl(null, Validators.required),
      school_name: new FormControl(null, Validators.required),
      school_level_id: new FormControl(null, Validators.required),
      school_level_name: new FormControl(null, Validators.required),
      school_short_name: new FormControl(null, Validators.required),
      school_location_id: new FormControl(null, Validators.required),
      school_location_name: new FormControl(null, Validators.required),
      is_all_year_level_checked: new FormControl(false, Validators.required),
      year_levels: new FormControl([]),
      event_name: new FormControl(null, Validators.required),
      event_category_id: new FormControl(null, Validators.required),
      event_category_name: new FormControl(null, Validators.required),
      rgb_hex: new FormControl(null, Validators.required),
      event_start_date: new FormControl(null, Validators.required),
      event_start_date_label: new FormControl(null, Validators.required),
      event_end_date: new FormControl(null, Validators.required),
      event_end_date_label: new FormControl(null, Validators.required),
      is_all_participant_checked: new FormControl(false, Validators.required),
      participants: new FormControl([]),
      event_description: new FormControl(null),
      attendance_required: new FormControl(false),
      excul_required: new FormControl(false),
    });
  }

  getFilteredYearLevels(): void {
    if (this.form.value.school_level_id !== null && this.form.value.academic_year !== null) {

      if (this.subscriber.year_levels) {
        this.subscriber.year_levels.unsubscribe();
      }

      this.loading.year_levels = true;
      this.subscriber.year_levels =
        this
          .academicService
          .getFilteredYearLevels({
            academic_year: this.form.value.academic_year,
            period_id: this.form.value.period_id,
            school_level_id: this.form.value.school_level_id,
            school_location_id: this.form.value.school_location_id,
          })
          .subscribe(res => {
            if (res.status) {
              this.yearLevels = res.data;
              for (const yearLevel of this.yearLevels) {
                yearLevel.is_checked = false;
              }
            } else {
              this.toastr.danger(res.message, code.error.error);
            }
            this.loading.year_levels = false;
            this.ref.detectChanges();
          }, err => {
            this.toastr.danger(code.error.internal_server_error, code.error.error);
            this.loading.year_levels = false;
            this.ref.detectChanges();
          });
    }
  }

  onChangeAcademicYear(item): void {
    this.form.get('academic_year').markAsTouched();
    this.form.get('academic_year').setValue(item ? item.academic_year : null);

    this.form.get('period_id').markAsTouched();
    this.form.get('period_id').setValue(item ? item.period_id : null);

    this.form.get('period_name').setValue(item ? item.period_name : null);
    this.form.get('school_level_id').setValue(null);
    this.form.get('school_location_id').setValue(null);
    this.form.get('year_levels').setValue([]);
    this.form.get('is_all_year_level_checked').setValue(false);
    this.yearLevels = [];
  }

  onChangeSchoolLevelAndLocation(item): void {
    this.form.get('school_level_id').markAsTouched();
    this.form.get('school_level_id').setValue(item ? item.school_level_id : null);

    this.form.get('school_name').setValue(item ? item.school_name : null);
    this.form.get('school_location_id').setValue(item ? item.school_location_id : null);
    this.form.get('school_level_name').setValue(item ? item.school_level_name : null);
    this.form.get('school_short_name').setValue(item ? item.school_short_name : null);
    this.form.get('school_location_name').setValue(item ? item.school_location_name : null);

    this.form.get('year_levels').setValue([]);
    this.form.get('is_all_year_level_checked').setValue(false);
    this.yearLevels = [];
    this.getFilteredYearLevels();
  }

  onChangeEventCategory(item): void {
    this.form.get('event_category_id').markAsTouched();
    this.form.get('event_category_id').setValue(item ? item.event_category_id : null);
    this.form.get('event_category_name').setValue(item ? item.event_category_name : null);
    this.form.get('rgb_hex').setValue(item ? item.rgb_hex : null);
  }

  onChangeStartDate(item): void {
    this.form.get('event_start_date').markAsTouched();
    this.form.get('event_start_date').setValue(item || null);
    this.form.get('event_start_date_label').setValue(moment(new Date(item)).format('MMM, DD yyyy') || null);
  }

  onChangeEndDate(item): void {
    this.form.get('event_end_date').markAsTouched();
    this.form.get('event_end_date').setValue(item || null);
    this.form.get('event_end_date_label').setValue(moment(new Date(item)).format('MMM, DD yyyy') || null);
  }

  onChangeToggleAttendance(item): void {
    this.form.get('attendance_required').setValue(item);
  }

  onChangeToggleExcul(item): void {
    this.form.get('excul_required').setValue(item);
  }

  onCheckAllParticipant(item): void {
    this.participants.forEach(i => i.is_checked = item);
    this.validateParticipants();
  }

  onCheckParticipant(item, index): void {
    this.participants[index].is_checked = item;
    this.validateParticipants();
  }

  onCheckAllYearLevel(item): void {
    this.yearLevels.forEach(i => i.is_checked = item);
    this.validateYearLevels();
  }

  onCheckYearLevel(item, index): void {
    this.yearLevels[index].is_checked = item;
    this.validateYearLevels();
  }

  validateYearLevels(): void {
    const valid = this.yearLevels.filter(i => i.is_checked).length;
    this.allYearLevelsChecked = valid === this.yearLevels.length;
    if (valid === 0) {
      this.validation.year_levels = false;
      return;
    }

    this.validation.year_levels = true;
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
    this.form.get('year_levels').setValue(this.yearLevels);
    this.form.get('participants').setValue(this.participants);

    if (
      this.form.get('event_start_date').value
      || this.form.get('event_end_date').value
    ) {
      const date = new Date(this.form.get('event_end_date').value).setHours(23, 59, 59, 0);
      this.form.get('event_end_date').setValue(moment(new Date(date))['_i']);
    }

    const startDate = new Date(this.form.get('event_start_date').value).toISOString();
    const endDate = new Date(this.form.get('event_end_date').value).toISOString();

    this.form.get('event_start_date').setValue(startDate);
    this.form.get('event_end_date').setValue(endDate);

    if (this.subscriber.save) {
      this.subscriber.save.unsubscribe();
    }

    this.loading.save = true;
    this.subscriber.save =
      this
        .dateService
        .createEventCalendar(this.form.value)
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
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.save = false;
          this.ref.detectChanges();
        });
  }

}
