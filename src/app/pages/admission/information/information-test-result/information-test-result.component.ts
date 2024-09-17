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
  selector: 'skr-information-test-result',
  templateUrl: './information-test-result.component.html',
  styleUrls: ['./information-test-result.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InformationTestResultComponent implements OnInit, OnChanges, AfterViewInit {
  @Input() candidate = null;
  @Input() currentStep = null;
  @Input() batchDetail = null;
  @Input() agreementSteps = {};
  @ViewChild('agreementModal') agreementModal: any;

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
    agreement: false,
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

  agreementContent = null;
  selectedAgreementData = null;

  form: FormGroup;

  ngbModalOptions: NgbModalOptions = {
    backdrop : 'static',
    keyboard : false,
    size: 'xl',
  };

  modalRef: NgbModalRef;

  isSubmitEnabled: boolean = false;
  agreementLoaded = false;

  announcementDate = null;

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
    if (this.currentStep === 'Test Result') {
      this.loadAgreementContent();
    }

    this.candidateId = this.candidate.candidate.candidate_id;

    this.loaded = true;

    if (this.agreementLoaded) {
      const modalBody = this.agreementModal.elementRef.nativeElement.ownerDocument.querySelector('.modal-body');

      if (modalBody && modalBody.scrollHeight <= modalBody.clientHeight) {
        this.isSubmitEnabled = true;
      }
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
    if (this.agreementSteps['Test Result'] && this.agreementSteps['Test Result'].length > 0) {
      this.modalService.dismissAll();
      this.agreementContent = this.agreementSteps['Test Result'][0].agreement_content;
      this.selectedAgreementData = this.agreementSteps['Test Result'][0];
      this.modalRef = this.modalService.open(this.agreementModal, this.ngbModalOptions);

      this.loading.agreement = false;
      this.agreementLoaded = true;

      if (this.agreementLoaded) {
        setTimeout(() => {
          const modalBody = this.agreementModal.elementRef.nativeElement.ownerDocument.querySelector('.modal-body');

          if (modalBody && modalBody.scrollHeight <= modalBody.clientHeight) {
            this.isSubmitEnabled = true;
          }
          this.ref.detectChanges();
        }, 1000);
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

    this.subscription.check_steps = this.admissionService.checkSteps(this.candidateId, 'test_result').subscribe(
      (res1) => {
        // if (res1.status) {
          this.subscription.check = this.admissionService.checkTestResult(this.candidateId).subscribe(
            (res) => {
              if (res.status) {
                this.status = res.data?.status;
                this.scores = res.data?.scores;
                this.announcementDate = res.data?.announcement_date;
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
        // } else {
        //   // window.location.reload();
        // }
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

  closeModalAgreement(): void {
    this.getCandidateDetail();
  }

  getCandidateDetail() {
    this.admissionService.candidateDetail(this.candidateId).subscribe({
      next: (res) => {
        if (res.status) {
          this.candidate = res.data;

          this.agreementContent = null;
          this.selectedAgreementData = null;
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
        this.modalService.dismissAll();
        await this.processNextStep();
      },
    });
  }

  scrollingAgreementModal(event: any): void {
    const target = event.target;
    const atBottom = target.scrollHeight - target.scrollTop === target.clientHeight;
    this.isSubmitEnabled = atBottom;
  }

  decisionAgreement(data: boolean) {
    this.loading.agreement = true;
    this.isSubmitEnabled = false;

    this.ref.detectChanges();

    this.admissionService.decisionAgreement(this.candidateId, data, this.selectedAgreementData).subscribe({
      next: (res) => {
        if (res.status) {
          this.getCandidateDetail();
          this.agreementLoaded = false;
          this.ref.detectChanges();
        }
      },
      error: (err) => {
        console.error(err);
        this.toastr.danger(err.message);
      },
      complete: () => {

      },
    });
  }
}
