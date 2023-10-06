import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {NbStepperComponent, NbToastrService} from '@nebular/theme';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {code} from '../../../@core/data/code';
import {AcademicService} from '../../../@core/api/academic.service';

@Component({
  selector: 'skr-academic-data',
  templateUrl: './academic-data.component.html',
  styleUrls: ['./academic-data.component.scss'],
})
export class AcademicDataComponent implements OnInit {
  @ViewChild('stepper') stepper: NbStepperComponent;

  stepperForm: FormGroup;

  loading = false;

  initSummary = 0;
  resetFormTrigger = 0;

  constructor(
    private academicService: AcademicService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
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
    } else if (step === 'period') {
      this.stepperForm.get('period_form').setValue(data);
    } else if (step === 'academic-calendar') {
      this.stepperForm.get('academic_calendar_form').setValue(data);
    } else if (step === 'subject') {
      this.stepperForm.get('subject_form').setValue(data);
    } else if (step === 'period-setup') {
      this.stepperForm.get('period_setup_form').setValue(data);
      this.initSummary += 1;
    } else if (step === 'summary') {
      this.onSubmit();
    }
    this.stepper.next();
  }

  onClickPrev() {
    this.stepper.previous();
  }

  onSubmit() {
    const value = this.stepperForm.value;
    this.loading = true;
    this.academicService.saveAcademicCalendar(value)
      .subscribe(res => {
        if (res.status) {
          this.toastr.success('Data Saved', 'Academic Data');
          this.resetFormTrigger += 1;
          this.stepper.reset();
          this.initForms();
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
