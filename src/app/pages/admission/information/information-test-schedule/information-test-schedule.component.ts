import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  ViewChild,
  Input,
  OnChanges,
  SimpleChanges,
  AfterViewInit,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NbMediaBreakpointsService, NbThemeService, NbToastrService } from '@nebular/theme';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { code } from '../../../../@core/data/code';
import { AuthService } from '../../../../@core/api/auth.service';
import { TenantService } from '../../../../@core/api/tenant.service';
import { switchMap } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs/internal/BehaviorSubject';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'skr-information-test-schedule',
  templateUrl: './information-test-schedule.component.html',
  styleUrls: ['./information-test-schedule.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InformationTestScheduleComponent implements OnInit, OnChanges, AfterViewInit {
  @ViewChild('qrCode') modalQrCode;
  @ViewChild('agreementModal') agreementModal: any;

  @Input() candidate = null;
  @Input() currentStep = null;
  @Input() batchDetail = null;
  @Input() agreementSteps = {};
  @Input() isMobile = false;

  hostname = {
    tenant_uuid: null,
  };

  isSubmitEnabled: boolean = false;

  subscription = {
    schedules: null,
    profile: null,
    me: null,
    tenant_products: null,
    check_steps: null,
  };

  loading = {
    profile: false,
    schedules: false,
    agreement: false,
  };

  code = null;

  error = null;
  data = null;
  profile = null;
  schedules = [];
  tenantProducts = null;
  stepDetail = null;

  modalRef;

  candidateId = null;
  agreementContent = null;
  selectedAgreementData = null;

  ngbModalOptions: NgbModalOptions = {
    backdrop: 'static',
    keyboard: false,
    size: 'xl',
  };

  loaded = false;
  agreementLoaded = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private modal: NgbModal,
    private authService: AuthService,
    private tenantService: TenantService,
    private http: HttpClient,
  ) { }

  ngOnInit(): void {
    this.me();
    this.getCurrentStep();
  }

  ngAfterViewInit(): void {
    // Pastikan bahwa view sudah terload sempurna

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

  async loadAgreementContent() {
    if (this.agreementSteps['Test Schedule'] && this.agreementSteps['Test Schedule'].length > 0) {
      this.modal.dismissAll();
      this.agreementContent = this.agreementSteps['Test Schedule'][0].agreement_content;
      this.selectedAgreementData = this.agreementSteps['Test Schedule'][0];
      this.modalRef = this.modal.open(this.agreementModal, this.ngbModalOptions);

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

  me(): void {
    if (this.subscription.me) {
      this.subscription.me.unsubscribe();
    }

    this.subscription.me = this.authService.check('information-test-schedule').subscribe((res) => {
      if (res.status) {
        this.profile = res.data;
        this.getTenantProductList();
      } else {
        this.toastr.danger(res.message, code.error.error);
      }
      this.ref.detectChanges();
    });
  }

  getCurrentStep() {
    this.stepDetail = this.batchDetail.registration_steps.find((step: any) => step.step_name === 'Test Schedule');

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
    const currentStep = this.candidate.steps.findIndex((i) => i.step_name === 'Test Schedule');
    if (this.candidate.steps[currentStep] !== undefined && this.candidate.steps[currentStep].disable) {
      this.router.navigate(['./'], { relativeTo: this.route });
    } else {
      if (this.currentStep === 'Test Schedule') {
        this.getTestSchedules(+this.candidate.candidate.candidate_id);
      }
    }

    // if (this.loaded) {
    //   if (this.agreementSteps['Test Schedule'] && this.agreementSteps['Test Schedule'].length > 0) {
    //     await this.loadAgreementContent();
    //     this.modalRef = this.modal.open(this.agreementModal, this.ngbModalOptions);
    //   }
    // }
  }

  getTestSchedules(candidateId: number): void {
    if (this.subscription.schedules) {
      this.subscription.schedules.unsubscribe();
    }

    if (this.subscription.check_steps) {
      this.subscription.check_steps.unsubscribe();
    }

    this.loading.schedules = true;
    this.subscription.check_steps = this.admissionService.checkSteps(candidateId, 'test_schedule').subscribe(
      (res1) => {
        if (res1.status) {
          this.subscription.schedules = this.admissionService.candidateTestSchedules(candidateId).subscribe(
            (res) => {
              if (res.status) {
                this.data = res.data;
                this.schedules = this.data ? this.data.schedules : [];
                this.schedules.forEach(function (part, index) {
                  part.start_time = new Date(part.start_date).toLocaleTimeString('it-IT');
                  part.end_time = new Date(part.end_date).toLocaleTimeString('it-IT');
                }, this.schedules);

                if (this.schedules.length > 0) {
                  this.loadAgreementContent();
                }

              } else {
                this.error = res.message;
                this.toastr.danger(this.error, code.error.error);
              }
              this.loading.schedules = false;
              this.ref.detectChanges();
            },
            (err) => {
              this.error = code.error.internal_server_error;
              this.toastr.danger(this.error, code.error.error);
              this.loading.schedules = false;
              this.ref.detectChanges();
            },
          );
        } else {
          window.location.reload();
        }
      },
      (err) => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error, code.error.error);
      },
    );
  }

  getTenantProductList(): void {
    if (this.subscription.tenant_products) {
      this.subscription.tenant_products.unsubscribe();
    }

    this.subscription.tenant_products = this.tenantService.getSokratesTenantProducts(this.profile.tenant_uuid).subscribe(
      (res) => {
        if (res.status) {
          this.tenantProducts = res.result.data;
        } else {
          this.error = res.message;
          this.toastr.danger(this.error, code.error.error);
        }

        this.ref.detectChanges();
      },
      (err) => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error, code.error.error);
        this.ref.detectChanges();
      },
    );
  }

  onClickQrCode(schedule: any): void {
    this.code = `${schedule.schedule_participant_id}#${schedule.schedule_criteria_id}#${schedule.criteria_id}#${schedule.schedule_id}#${schedule.start_date}#${schedule.end_date}`;

    this.modalRef = this.modal.open(this.modalQrCode, {
      centered: true,
      size: 'md',
      keyboard: false,
      scrollable: false,
    });
  }

  closeModal(): void {
    this.modal.dismissAll();
  }

  async onClickDoQuiz(quiz_id: number) {
    const lmsTeacherProduct = this.tenantProducts.find((product: any) => product.code === 'lms_admission');
    const token = await this.authService.getToken().toPromise();

    // console.log('lmsTeacherProduct', lmsTeacherProduct);
    // console.log('token', token);

    const url = `${lmsTeacherProduct.url}/auth/login?token=${token}&source=auth&action=do_quiz&quiz_id=${quiz_id}`;
    // const url = `http://localhost:4201/auth/login?token=${token}&source=auth&action=do_quiz&quiz_id=${quiz_id}`;
    window.open(url, '_blank');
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
        this.modal.dismissAll();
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
