import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Input,
  OnChanges,
  SimpleChanges,
  AfterViewInit,
  ViewChild,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NbToastrService } from '@nebular/theme';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { code } from '../../../../@core/data/code';
import { AdmissionService } from '../../../../@core/api/admission.service';
// import {AcademicService} from '../../../../@core/api/academic.service';
import { NgbModal, NgbModalRef, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'skr-information-v2-test-result',
  templateUrl: './information-v2-test-result.component.html',
  styleUrls: ['./information-v2-test-result.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InformationV2TestResultComponent implements OnInit, OnChanges, AfterViewInit {
  @Input() candidate = null;
  @Input() currentStep = null;
  @Input() batchDetail = null;
  @Input() agreementSteps = {};

  subscription = {
    profile: null,
    submit: null,
    check: null,
    batches: null,
    schools: null,
    check_steps: null,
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

  loaded = false;

  openAgreementModal: boolean = false;
  agreements: any[] = [];

  form: FormGroup;

  announcementDate = null;

  isReRegister = false;
  reRegisterData = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private admissionService: AdmissionService,
    // private academicService: AcademicService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private modalService: NgbModal,
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.getCurrentStep();
  }

  ngAfterViewInit(): void {
    // Pastikan bahwa view sudah terload sempurna
    this.candidateId = this.candidate.candidate.candidate_id;
    this.loaded = true;

    if (this.currentStep === 'Test Result') {
      this.loadAgreementContent();
    }

    this.ref.detectChanges();
  }

  getCurrentStep() {
    this.stepDetail = this.batchDetail.registration_steps.find((step: any) => step.step_name === 'Test Result');

    // strip html tags buat step_notes
    // if (this.stepDetail) {
    //   if (this.stepDetail.step_notes) {
    //     this.stepDetail.step_notes = this.stepDetail.step_notes.replace(/<\/?[^>]+(>|$)/g, '');
    //   }
    // }
  }

  decodeHtmlEntities(text: string): string {
    const textarea = document.createElement('textarea');
    textarea.innerHTML = text;
    return textarea.value;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!this.candidate) {
      return;
    }
    if (changes.candidate || changes.currentStep || this.candidate) {
      this.processNextStep();
    }
  }

  async processNextStep(): Promise<void> {
    this.candidateId = this.candidate.candidate.candidate_id;
    const currentStep = this.candidate.steps.findIndex((i) => i.step_name === 'Test Result');
    if (this.candidate.steps[currentStep] !== undefined && this.candidate.steps[currentStep].disable) {
      this.router.navigate(['./'], { relativeTo: this.route });
    } else {
      if (this.currentStep === 'Test Result') {
        this.getSchoolLocations();
        this.checkTestResult();
        if (this.loaded) {
          if (this.agreementSteps['Test Result'] && this.agreementSteps['Test Result'].length > 0) {
            await this.loadAgreementContent();
          }
        }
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

  async loadAgreementContent() {
    // Only load agreement if current step is Test Result
    if (this.currentStep !== 'Test Result') {
      return;
    }

    if (this.agreementSteps['Test Result'] && this.agreementSteps['Test Result'].length > 0) {
      this.modalService.dismissAll();
      this.agreements = this.agreementSteps['Test Result'];

      // Check if all agreements are already signed before opening modal
      const unsignedAgreements = this.agreements.filter((agreement) => !agreement.is_signed);

      // Only open modal if there are unsigned agreements
      if (unsignedAgreements.length > 0) {
        this.openAgreementModal = true;
      }
    }
    this.ref.detectChanges();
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

    if (this.subscription.check_steps) {
      this.subscription.check_steps.unsubscribe();
    }

    this.loading.check = true;

    this.subscription.check_steps = this.admissionService
      .checkSteps(this.candidateId, 'test_result')
      .subscribe((res1) => {
        if (res1.status) {
          this.subscription.check = this.admissionService.checkTestResult(this.candidateId).subscribe(
            (res) => {
              if (res.status) {
                this.status = res.data?.status;
                this.scores = res.data?.scores;
                this.announcementDate = res.data?.announcement_date;
                this.isReRegister = res.data?.is_re_register || false;
                if (this.isReRegister) {
                  this.reRegisterData = {
                    batch_target: res.data.batch_target,
                    batch_step_target: res.data.batch_step_target,
                  };
                }
              }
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
        } else {
          window.location.reload();
        }
      });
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

  onAgreementClose(): void {
    this.openAgreementModal = false;
    this.ref.detectChanges();
  }

  onAllAgreementsConfirmed(): void {
    this.openAgreementModal = false;
    this.getCandidateDetail();
  }

  getCandidateDetail() {
    this.admissionService.candidateDetail(this.candidateId).subscribe({
      next: (res) => {
        if (res.status) {
          this.candidate = res.data;
          this.agreementSteps = {};
          this.ref.detectChanges();
          this.candidate.steps.forEach((step) => {
            if (step.agreements && step.agreements.length > 0) {
              if (!this.agreementSteps[step.step_name]) {
                this.agreementSteps[step.step_name] = [];
              }
              step.agreements.forEach((agreement) => {
                this.agreementSteps[step.step_name].push(agreement);
              });
            }
          });
          this.ref.detectChanges();
        }
      },
      error: (err) => {
        // kalo ada error
        console.error(err);
        this.toastr.danger(err.message);
      },
      complete: async () => {
        // Kode yang dijalankan setelah subscription selesai
        await this.processNextStep();
      },
    });
  }
}
