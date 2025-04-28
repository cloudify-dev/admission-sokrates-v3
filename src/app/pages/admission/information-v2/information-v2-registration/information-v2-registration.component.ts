import { Component, OnInit, ChangeDetectionStrategy, Input, OnChanges, SimpleChanges, ViewChild, ChangeDetectorRef, AfterViewInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NbMenuService, NbTabComponent, NbTabsetComponent, NbToastrService } from '@nebular/theme';
import { dynamicSortMultiple } from '../../../../@core/utils/sort';
import { NgbModal, NgbModalRef, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { AdmissionService } from '../../../../@core/api/admission.service';

@Component({
  selector: 'skr-information-v2-registration',
  templateUrl: './information-v2-registration.component.html',
  styleUrls: ['./information-v2-registration.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InformationV2RegistrationComponent implements OnInit, OnChanges, AfterViewInit {
  @Input() tabset: NbTabsetComponent;
  @Input() candidate = null;
  @Input() isSuperadmin = null;
  @Input() batchDetail = null;
  @Input() agreementSteps = {};

  @ViewChild('agreementModal') agreementModal: any;

  isSubmitEnabled: boolean = false;

  subscription = {
    profile: null,
    candidate_detail: null,
  };

  loading = {
    profile: false,
    agreement: false,
  };

  maxStep = 1;
  nextStep = null;

  error = null;
  stepDetail = null;

  loaded = false;

  candidateId = null;
  agreementContent = null;
  selectedAgreementData = null;
  agreementLoaded = false;

  ngbModalOptions: NgbModalOptions = {
    backdrop : 'static',
    keyboard : false,
    size: 'xl',
  };

  modalRef: NgbModalRef;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private modalService: NgbModal,
    private ref: ChangeDetectorRef,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
  ) {}

  ngOnInit(): void {
    this.getCurrentStep();
  }

  getCurrentStep() {
    this.stepDetail = this.batchDetail.registration_steps.find((step: any) => step.step_name === 'Registration');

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
    if (changes.candidate && this.candidate) {
      this.processNextStep();
    }
  }

  ngAfterViewInit(): void {
    // Pastikan bahwa view sudah terload sempurna

    this.loadAgreementContent();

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
    if (this.agreementSteps['Registration'] && this.agreementSteps['Registration'].length > 0) {
      this.agreementContent = this.agreementSteps['Registration'][0].agreement_content;
      this.selectedAgreementData = this.agreementSteps['Registration'][0];
      this.modalRef = this.modalService.open(this.agreementModal, this.ngbModalOptions);

      this.loading.agreement = false;
      this.agreementLoaded = true;
    }

    this.ref.detectChanges();
  }

  scrollingAgreementModal(event: any): void {
    const target = event.target;
    const atBottom = target.scrollHeight - target.scrollTop === target.clientHeight;
    this.isSubmitEnabled = atBottom;
  }

  async processNextStep(): Promise<void> {
    this.maxStep = this.candidate.steps.length || 1;

    const index = this.candidate.steps
      .sort(dynamicSortMultiple('step_order'))
      .findIndex((i) => i.step_name === 'Registration');

    this.nextStep = this.candidate.steps[index + 1] !== undefined ? this.candidate.steps[index + 1] : null;

    if (this.loaded && this.agreementSteps && this.agreementSteps['Registration'] && this.agreementSteps['Registration'].length > 0) {
      await this.loadAgreementContent();
    }

    // kalau step registrasi ternyata kedisable, set defaultnya ke tab profile.
    // saat ini dikomen dulu karena ada validasi batch yang punya registration payment di step 1
    // dikomen khusus untuk registration dan registration_payment
    // if (this.candidate.steps[index] && this.candidate.steps[index].disable) {
    //   this.tabset.selectTab(this.tabset.tabs.get(0));
    //   // window.location.reload();
    // }
  }

  onClickNextStep(): void {
    const tab = this.tabset.tabs.find((i) => i.tabTitle === this.nextStep.step_name);
    this.tabset.selectTab(tab);
  }

  onClickRegistrationPage() {
    // dibuat begini dulu supaya bisa membedakan dari halaman admin atau bukan
    this.candidateId = this.route.snapshot.paramMap.get('candidate_id');
    if (this.candidate.status.current_status === 'registration_unfilled') {
      // superadmin routing asalnya dari admission/candidate/information/:candidate_id/profile --> mundur 3 biar ke admission/
      // selain superadmin routingnya dari admission/information/profile --> mundur 1 biar ke admission/
      if (this.isSuperadmin ||  this.candidateId) {
        setTimeout(() => {
          this.router.navigate(['../../../registration/ppdb'], { relativeTo: this.route });
        });
      } else {
        setTimeout(() => {
          this.router.navigate(['../registration/ppdb'], { relativeTo: this.route });
        });
      }
    }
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
