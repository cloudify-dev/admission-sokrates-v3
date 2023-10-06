import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {NbStepperComponent, NbToastrService} from '@nebular/theme';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {code} from '../../../@core/data/code';
import {AcademicService} from '../../../@core/api/academic.service';
import {ActivatedRoute, Router} from '@angular/router';
import * as moment from 'moment';
import swal from 'sweetalert2';

@Component({
  selector: 'skr-school-setting-form',
  templateUrl: './school-setting-form.component.html',
  styleUrls: ['./school-setting-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchoolSettingFormComponent implements OnInit {
  @ViewChild('stepper') stepper: NbStepperComponent;

  stepperForm: FormGroup;

  subscriber = {
    save: null,
    check: null,
  };

  loading = false;
  isExists = false;

  initSummary = 0;
  resetFormTrigger = 0;

  constructor(
    private academicService: AcademicService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
  ) { }

  ngOnInit(): void {
    this.initForms();
  }

  initForms() {
    this.stepperForm = new FormGroup({
      'setting_form': new FormGroup({
        'setting_toggle': new FormControl('by_school_level', Validators.required),
        'schools': new FormControl([], Validators.required),
        'school_ids': new FormControl([], Validators.required),
        'school_levels': new FormControl([], Validators.required),
        'school_level_ids': new FormControl([], Validators.required),
        'angkatan': new FormControl(null),
      }),
      'period_form': new FormGroup({
        'period_group': new FormControl(null, Validators.required),
      }),
      'academic_calendar_form': new FormGroup({
        'school_days': new FormControl([], Validators.required),
        'periods': new FormControl([], Validators.required),
        'generate_public_holiday': new FormControl(false),
        'copy_latest_competencies': new FormControl(false),
        'copy_latest_subject_data': new FormControl(false),
        'copy_latest_master_predicate': new FormControl(false),
      }),
      'subject_form': new FormGroup({
        'added_subjects': new FormControl([], Validators.required),
      }),
      'period_setup_form': new FormGroup({
        'periods': new FormControl([], Validators.required),
      }),
    });
  }

  onClickNext(data, step) {
    if (step === 'setting') {
      this.stepperForm.get('setting_form').setValue(data);
      this.stepper.next();
    } else if (step === 'period') {
      this.stepperForm.get('period_form').setValue(data);
      this.stepper.next();
    } else if (step === 'academic-calendar') {
      this.stepperForm.get('academic_calendar_form').setValue(data);
      this.checkExistingAcademicCalendar();
    } else if (step === 'subject') {
      this.stepperForm.get('subject_form').setValue(data);
      this.initSummary += 1;
      this.stepper.next();
    } else if (step === 'summary') {
      this.onSubmit();
    }
  }

  checkExistingAcademicCalendar(): void {
    if (this.subscriber.check) {
      this.subscriber.check.unsubscribe();
    }

    this.loading = true;
    this.subscriber.check =
    this
      .academicService
      .checkAcademicCalendar({
        periods: this.stepperForm.value.academic_calendar_form.periods,
        school_ids: this.stepperForm.value.setting_form.school_ids,
        school_level_ids: this.stepperForm.value.setting_form.school_level_ids,
      })
      .subscribe(res => {
        if (res.status) {
          const data = res.data || [];
          this.isExists = data.length > 0;
          if (!this.isExists) {
            this.stepper.next();
          } else {
            swal.fire({
              text: 'Academic Calendar Already Exists!',
              icon: 'warning',
              confirmButtonColor: '#3085d6',
              confirmButtonText: 'OK',
            });
          }
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading = false;
        this.ref.detectChanges();
      }, err => {
        this.loading = false;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      });
    return;
  }

  onClickPrev(): void {
    this.stepper.previous();
  }

  convertDate(): void {
    const periods = this.stepperForm.value.academic_calendar_form.periods;
    for (const period of periods) {
      period.academic_start_date = moment(new Date(period.academic_start_date)).format('YYYY-MM-DD');
      period.academic_end_date = moment(new Date(period.academic_end_date)).format('YYYY-MM-DD');
      period.attendance_start_date = moment(new Date(period.attendance_start_date)).format('YYYY-MM-DD');
      period.attendance_end_date = moment(new Date(period.attendance_end_date)).format('YYYY-MM-DD');
    }
  }

  onSubmit(): void {
    this.convertDate();
    if (this.subscriber.save) {
      this.subscriber.save.unsubscribe();
    }
    const value = this.stepperForm.value;

    this.loading = true;
    this.subscriber.save =
      this
        .academicService
        .saveAcademicCalendar(value)
        .subscribe(res => {
          if (res.status) {
            this.toastr.success('Data Saved', 'Academic Data');
            this.resetFormTrigger += 1;
            this.stepper.reset();
            this.initForms();
            this.router.navigate([`/pages/school-setting/list/academic`], {relativeTo: this.route});
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading = false;
          this.ref.detectChanges();
        });
  }
}
