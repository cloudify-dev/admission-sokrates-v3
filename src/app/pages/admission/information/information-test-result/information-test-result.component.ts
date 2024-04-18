import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Input,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NbToastrService } from '@nebular/theme';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { code } from '../../../../@core/data/code';
import { AdmissionService } from '../../../../@core/api/admission.service';
// import {AcademicService} from '../../../../@core/api/academic.service';

@Component({
  selector: 'skr-information-test-result',
  templateUrl: './information-test-result.component.html',
  styleUrls: ['./information-test-result.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InformationTestResultComponent implements OnInit, OnChanges {
  @Input() candidate = null;
  @Input() currentStep = null;
  @Input() batchDetail = null;

  subscription = {
    profile: null,
    submit: null,
    check: null,
    batches: null,
    schools: null,
  };

  loading = {
    profile: false,
    submit: false,
    check: false,
    batch: false,
    schools: false,
  };

  items = {
    schools: [],
    batches: [],
  };

  status = null;
  scores = null;
  error = null;
  candidateId = null;
  stepDetail = null;

  form: FormGroup;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private admissionService: AdmissionService,
    // private academicService: AcademicService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.getCurrentStep();
  }

  getCurrentStep() {
    this.stepDetail = this.batchDetail.registration_steps.find((step: any) => step.step_name === 'Test Result');

    // strip html tags buat step_notes
    if (this.stepDetail) {
      if (this.stepDetail.step_notes) {
        this.stepDetail.step_notes = this.stepDetail.step_notes.replace(/<\/?[^>]+(>|$)/g, '');
      }
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!this.candidate) {
      return;
    }
    if (changes.candidate || changes.currentStep || this.candidate) {
      this.processNextStep();
    }
  }

  processNextStep(): void {
    this.candidateId = this.candidate.candidate.candidate_id;
    const currentStep = this.candidate.steps.findIndex((i) => i.step_name === 'Test Result');
    if (this.candidate.steps[currentStep] !== undefined && this.candidate.steps[currentStep].disable) {
      this.router.navigate(['./'], { relativeTo: this.route });
    } else {
      if (this.currentStep === 'Test Result') {
        this.getSchoolLocations();
        this.checkTestResult();
      }
    }
  }

  initForm(): void {
    this.form = new FormGroup({
      school_level_id: new FormControl(null, Validators.required),
      school_location_id: new FormControl(null, Validators.required),
      batch_id: new FormControl(null, Validators.required),
    });
  }

  getSchoolLocations(): void {
    if (this.subscription.schools) {
      this.subscription.schools.unsubscribe();
    }

    this.loading.schools = true;
    this.subscription.schools = this.admissionService.getAdmissionRegistrationSchools().subscribe(
      (res) => {
        if (res.status) {
          this.items.schools = res.data;
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.schools = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.schools = false;
        this.ref.detectChanges();
      },
    );
  }

  checkTestResult(): void {
    if (this.subscription.check) {
      this.subscription.check.unsubscribe();
    }

    this.loading.check = true;
    this.subscription.check = this.admissionService.checkTestResult(this.candidateId).subscribe(
      (res) => {
        if (res.status) {
          this.status = res.data?.test_result;
          this.scores = res.data?.scores;
        }
        // else {
        //   this.error = res.message;
        //   // this.toastr.danger(this.error, code.error.error);
        // }
        this.loading.check = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error, code.error.error);
        this.loading.check = false;
        this.ref.detectChanges();
      },
    );
  }

  onSubmit(): void {
    if (this.subscription.submit) {
      this.subscription.submit.unsubscribe();
    }

    this.loading.submit = true;
    this.subscription.submit = this.admissionService.reRegisterCandidate(this.candidateId, this.form.value).subscribe(
      (res) => {
        if (res.status) {
          this.toastr.success(code.success.data_saved, code.success.success);
          window.location.reload();
        } else {
          this.error = res.message;
          this.toastr.danger(this.error, code.error.error);
        }
        this.loading.submit = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error, code.error.error);
        this.loading.submit = false;
        this.ref.detectChanges();
      },
    );
  }

  onChangeSchoolLevel(item: any): void {
    this.form.controls['school_level_id'].markAsTouched();
    this.form.controls['school_level_id'].setValue(item ? +item.school_level_id : null);

    this.form.controls['school_location_id'].markAsTouched();
    this.form.controls['school_location_id'].setValue(item ? +item.school_location_id : null);

    this.form.controls['batch_id'].setValue(null);
  }

  onChangeBatch(item): void {
    this.form.controls['batch_id'].markAsTouched();
    this.form.controls['batch_id'].setValue(item ? +item.batch_id : null);
  }
}
