import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  ViewChild,
  Input,
  Output,
  EventEmitter,
  OnChanges,
  SimpleChanges,
  AfterViewInit,
  OnDestroy,
} from '@angular/core';
import { NgbModal, NgbModalOptions, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { AdmissionService } from '../../api/admission.service';
import { NbToastrService } from '@nebular/theme';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'skr-admission-candidate-agreement',
  templateUrl: './admission-candidate-agreement.component.html',
  styleUrls: ['./admission-candidate-agreement.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdmissionCandidateAgreementComponent implements OnInit, OnChanges, AfterViewInit, OnDestroy {
  @ViewChild('agreementModal') agreementModal: any;

  @Input() candidateId: number = null;
  @Input() agreements: any[] = [];
  @Input() stepName: string = '';
  @Input() open: boolean = false;
  @Input() autoClose: boolean = true; // Default true untuk backward compatibility
  @Input() forceOpen: boolean = false; // Force open modal even if all agreements are signed (for Files tab view)

  @Output() close = new EventEmitter();
  @Output() allAgreementsConfirmed = new EventEmitter();

  loading = {
    agreement: false,
  };

  isSubmitEnabled: boolean = false;
  agreementLoaded: boolean = false;
  showScrollIndicator: boolean = false;

  currentAgreementIndex: number = 0;
  currentAgreement: any = null;
  agreementContent: string = null;
  confirmedAgreements: Set<number> = new Set();

  modalRef: NgbModalRef;
  resizeObserver: ResizeObserver;

  ngbModalOptions: NgbModalOptions = {
    backdrop: 'static',
    keyboard: false,
    size: 'xl',
    centered: true,
    scrollable: true,
  };

  constructor(
    private modalService: NgbModal,
    private ref: ChangeDetectorRef,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private translate: TranslateService,
  ) {}

  ngOnInit(): void {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.open || changes.agreements) {
      if (this.open && this.agreements && this.agreements.length > 0) {
        this.currentAgreementIndex = 0;
        this.confirmedAgreements.clear();
        // Delay to ensure view is ready
        setTimeout(() => {
          this.loadAgreementContent();
        }, 100);
      }
    }
  }

  ngAfterViewInit(): void {
    // If modal should be open on init
    if (this.open && this.agreements && this.agreements.length > 0) {
      setTimeout(() => {
        this.loadAgreementContent();
      }, 100);
    }
    this.ref.detectChanges();
  }

  loadAgreementContent(): void {
    if (!this.agreementModal) {
      console.warn('Agreement modal ViewChild not ready yet');
      return;
    }

    if (this.agreements && this.agreements.length > 0) {
      // Check if all agreements are already signed
      const unsignedAgreements = this.agreements.filter((agreement) => !agreement.is_signed);

      // Only close modal if all signed AND not forced to open (for Files tab view)
      if (unsignedAgreements.length === 0 && !this.forceOpen) {
        // All agreements are already signed, close modal
        this.closeModal();
        return;
      }

      // Set current agreement to the first one (regardless of signed status)
      this.currentAgreement = this.agreements[this.currentAgreementIndex];
      this.agreementContent = this.currentAgreement.agreement_content;
      this.isSubmitEnabled = false;
      this.agreementLoaded = true;

      if (!this.modalRef) {
        try {
          this.modalRef = this.modalService.open(this.agreementModal, this.ngbModalOptions);
        } catch (error) {
          console.error('Error opening modal:', error);
          return;
        }
      }

      // Check if content is short enough to enable submit immediately
      setTimeout(() => {
        this.checkScrollState();
        this.setupResizeObserver();
      }, 500);

      this.ref.detectChanges();
    }
  }

  checkScrollState(): void {
    const modalBody = this.agreementModal?.elementRef?.nativeElement?.ownerDocument?.querySelector('.modal-body');
    if (modalBody) {
      // Check if scrollable with 5px tolerance
      const isScrollable = modalBody.scrollHeight > modalBody.clientHeight + 5;
      const scrolledToBottom = Math.abs(modalBody.scrollHeight - modalBody.scrollTop - modalBody.clientHeight) <= 5;

      if (!isScrollable || scrolledToBottom) {
        // Content is short or already at bottom, enable button
        this.isSubmitEnabled = true;
        this.showScrollIndicator = false;
      } else {
        // Content is scrollable and not at bottom
        this.isSubmitEnabled = false;
        this.showScrollIndicator = true;
      }
      this.ref.detectChanges();
    }
  }

  setupResizeObserver(): void {
    const modalBody = this.agreementModal?.elementRef?.nativeElement?.ownerDocument?.querySelector('.modal-body');
    if (modalBody && !this.resizeObserver) {
      this.resizeObserver = new ResizeObserver(() => {
        this.checkScrollState();
      });
      this.resizeObserver.observe(modalBody);
    }
  }

  scrollingAgreementModal(event: any): void {
    const target = event.target;
    // Add tolerance of 5 pixels for scroll detection
    const scrolledToBottom = Math.abs(target.scrollHeight - target.scrollTop - target.clientHeight) <= 5;
    this.isSubmitEnabled = scrolledToBottom;

    // Hide scroll indicator only when reaches bottom
    if (scrolledToBottom) {
      this.showScrollIndicator = false;
    } else {
      // Show indicator if not at bottom and content is scrollable
      const isScrollable = target.scrollHeight > target.clientHeight + 5;
      this.showScrollIndicator = isScrollable;
    }

    this.ref.detectChanges();
  }

  scrollToIUnderstandButton(): void {
    const modalBody = this.agreementModal?.elementRef?.nativeElement?.ownerDocument?.querySelector('.modal-body');
    if (modalBody) {
      // Scroll to the very bottom of modal-body
      setTimeout(() => {
        modalBody.scrollTo({
          top: modalBody.scrollHeight,
          behavior: 'smooth',
        });

        // After scroll completes, check scroll state to update button and indicator
        setTimeout(() => {
          this.checkScrollState();
        }, 500);
      }, 10);
    }
  }

  goToNextAgreement(): void {
    // Navigate through ALL agreements (signed and unsigned)
    if (this.currentAgreementIndex < this.agreements.length - 1) {
      this.currentAgreementIndex++;
      this.isSubmitEnabled = false;
      this.currentAgreement = this.agreements[this.currentAgreementIndex];
      this.agreementContent = this.currentAgreement.agreement_content;

      // Check scroll state after content loads
      setTimeout(() => {
        this.checkScrollState();
      }, 500);

      this.ref.detectChanges();
    }
  }

  goToPreviousAgreement(): void {
    if (this.currentAgreementIndex > 0) {
      this.currentAgreementIndex--;
      this.isSubmitEnabled = false;
      this.currentAgreement = this.agreements[this.currentAgreementIndex];
      this.agreementContent = this.currentAgreement.agreement_content;

      // Check scroll state after content loads
      setTimeout(() => {
        this.checkScrollState();
      }, 500);

      this.ref.detectChanges();
    }
  }

  decisionAgreement(decision: boolean): void {
    if (!decision) {
      this.closeModal();
      return;
    }

    this.loading.agreement = true;
    this.isSubmitEnabled = false;
    this.ref.detectChanges();

    this.admissionService.decisionAgreement(this.candidateId, decision, this.currentAgreement).subscribe({
      next: (res) => {
        if (res.status) {
          // Mark this agreement as confirmed in local state
          this.confirmedAgreements.add(this.currentAgreement.agreement_batch_setting_id);

          // Update is_signed flag in the agreements array
          const agreementIndex = this.agreements.findIndex(
            (agreement) => agreement.agreement_batch_setting_id === this.currentAgreement.agreement_batch_setting_id,
          );

          if (agreementIndex !== -1) {
            this.agreements[agreementIndex].is_signed = true;

            // ambil data yang barusan ditanda tangani
            this.agreements[agreementIndex].signature_user_name = res.data.signature_user_name;
            this.agreements[agreementIndex].agree_time = res.data.agree_time;
          }

          const unsignedAgreements = this.agreements.filter((agreement) => !agreement.is_signed);

          // Check if this was the last agreement
          if (unsignedAgreements.length === 0) {
            // All agreements confirmed
            this.loading.agreement = false;

            // Only close modal if autoClose is true
            if (this.autoClose) {
              this.closeModal();
            }

            this.allAgreementsConfirmed.emit(true);
          } else {
            // Move to next agreement (if available)
            this.loading.agreement = false;
            if (this.currentAgreementIndex < this.agreements.length - 1) {
              this.goToNextAgreement();
            } else {
              // If at last agreement, just refresh the view
              this.ref.detectChanges();
            }
          }
        } else {
          this.loading.agreement = false;
          this.toastr.danger(res.message, 'Error');
        }
        this.ref.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.loading.agreement = false;
        this.toastr.danger(err.message || 'An error occurred', 'Error');
        this.ref.detectChanges();
      },
    });
  }

  closeModal(): void {
    // Cleanup resize observer
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }

    if (this.modalRef) {
      this.modalRef.close();
      this.modalRef = null;
    }
    this.modalService.dismissAll();
    this.close.emit(true);
  }

  get totalAgreements(): number {
    // Return total of ALL agreements (signed and unsigned)
    return this.agreements.length;
  }

  get currentAgreementNumber(): number {
    return this.currentAgreementIndex + 1;
  }

  get canGoNext(): boolean {
    // Can navigate to next if:
    // 1. Not at the last agreement, AND
    // 2. Current agreement is already signed OR has been confirmed in this session
    return (
      this.currentAgreementIndex < this.agreements.length - 1 &&
      (this.currentAgreement?.is_signed === true ||
        this.confirmedAgreements.has(this.currentAgreement?.agreement_batch_setting_id))
    );
  }

  get canGoPrevious(): boolean {
    return this.currentAgreementIndex > 0;
  }

  get isLastAgreement(): boolean {
    const unsignedAgreements = this.agreements.filter((agreement) => !agreement.is_signed);
    return this.currentAgreementIndex >= unsignedAgreements.length - 1;
  }

  get isCurrentAgreementSigned(): boolean {
    return this.currentAgreement?.is_signed === true;
  }

  formatAgreementDate(isoDate: string): string {
    if (!isoDate) return '';

    const date = new Date(isoDate);
    const currentLang = this.translate.currentLang || 'en';

    if (currentLang === 'id') {
      // Format Indonesia: 20 Januari 2026, 13:05
      const months = [
        'Januari',
        'Februari',
        'Maret',
        'April',
        'Mei',
        'Juni',
        'Juli',
        'Agustus',
        'September',
        'Oktober',
        'November',
        'Desember',
      ];

      const day = date.getDate();
      const month = months[date.getMonth()];
      const year = date.getFullYear();
      const hours = date.getHours().toString().padStart(2, '0');
      const minutes = date.getMinutes().toString().padStart(2, '0');

      return `${day} ${month} ${year}, ${hours}:${minutes}`;
    } else {
      // Format English: January 20, 2026, 1:05 PM
      const options: Intl.DateTimeFormatOptions = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      };

      return date.toLocaleString('en-US', options);
    }
  }

  ngOnDestroy(): void {
    // Cleanup resize observer on component destroy
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }
  }
}
