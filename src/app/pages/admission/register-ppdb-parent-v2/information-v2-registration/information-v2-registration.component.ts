import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  Input,
  OnChanges,
  SimpleChanges,
  ViewChild,
  ChangeDetectorRef,
  AfterViewInit,
} from '@angular/core';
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
  @Input() currentStep = null;
  @Input() isSuperadmin = null;
  @Input() batchDetail = null;
  @Input() agreementSteps = {};

  subscription = {
    profile: null,
    candidate_detail: null,
  };

  loading = {
    profile: false,
  };

  maxStep = 1;
  nextStep = null;

  error = null;
  stepDetail = null;

  loaded = false;

  candidateId = null;

  // New agreement component properties
  openAgreementModal: boolean = false;
  agreements: any[] = [];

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
    if (this.stepDetail) {
      if (this.stepDetail.step_notes) {
        this.stepDetail.step_notes = this.stepDetail.step_notes.replace(/<\/?[^>]+(>|$)/g, '');
      }
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.candidate && this.candidate) {
      this.processNextStep();
    }
  }

  ngAfterViewInit(): void {
    // Pastikan bahwa view sudah terload sempurna
    this.candidateId = this.candidate.candidate.candidate_id;
    this.loaded = true;
    this.loadAgreementContent();
    this.ref.detectChanges();
  }

  decodeHtmlEntities(text: string): string {
    const textarea = document.createElement('textarea');
    textarea.innerHTML = text;
    return textarea.value;
  }

  async loadAgreementContent() {
    // Only load agreement if current step is Registration
    if (this.currentStep !== 'Registration') {
      return;
    }

    if (this.agreementSteps['Registration'] && this.agreementSteps['Registration'].length > 0) {
      this.agreements = this.agreementSteps['Registration'];

      // Check if all agreements are already signed before opening modal
      const unsignedAgreements = this.agreements.filter((agreement) => !agreement.is_signed);

      // Only open modal if there are unsigned agreements
      if (unsignedAgreements.length > 0) {
        this.openAgreementModal = true;
      }
    }
    this.ref.detectChanges();
  }

  async processNextStep(): Promise<void> {
    this.maxStep = this.candidate.steps.length || 1;

    const index = this.candidate.steps
      .sort(dynamicSortMultiple('step_order'))
      .findIndex((i) => i.step_name === 'Registration');

    this.nextStep = this.candidate.steps[index + 1] !== undefined ? this.candidate.steps[index + 1] : null;

    if (
      this.loaded &&
      this.agreementSteps &&
      this.agreementSteps['Registration'] &&
      this.agreementSteps['Registration'].length > 0
    ) {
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
      if (this.isSuperadmin || this.candidateId) {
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
