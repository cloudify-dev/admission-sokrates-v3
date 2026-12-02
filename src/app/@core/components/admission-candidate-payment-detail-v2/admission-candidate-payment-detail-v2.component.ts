import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Input,
  Output,
  OnChanges,
  OnDestroy,
  SimpleChanges,
  EventEmitter,
} from '@angular/core';
import { code } from '../../data/code';
import { AdmissionService } from '../../api/admission.service';
import { NbToastrService } from '@nebular/theme';
import swal from 'sweetalert2';
import { TranslateService } from '@ngx-translate/core';
import { environment } from './../../../../environments/environment';

@Component({
  selector: 'skr-admission-candidate-payment-detail-v2',
  templateUrl: './admission-candidate-payment-detail-v2.component.html',
  styleUrls: ['./admission-candidate-payment-detail-v2.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdmissionCandidatePaymentDetailV2Component implements OnInit, OnChanges, OnDestroy {
  @Input() candidateId = null;
  @Input() open = false;
  @Input() isFinalPayment = false;
  @Input() confirmation = false;
  @Input() registrationOnly = false;
  @Input() currentStatus = null;

  @Output() close = new EventEmitter();
  @Output() confirmed = new EventEmitter();

  subscription = {
    confirmation: null,
    payment: null,
  };

  items = {
    hide: false,
    fee_relation: [],
    final_payment: [],
    registration_payment: [],
    total_final_payment: 0,
    total_remaining: 0,
  };

  loading = {
    confirmation: false,
    confirm: false,
    reject: false,
    payment: false,
    generate_nis: false,
  };

  isPaymentGateway = false;
  lastPaymentNeedApproval = false;
  drawerVisible = false;
  isProduction;

  private openAnimFrame: number | null = null;
  private closeTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private translate: TranslateService,
  ) {}

  ngOnInit(): void {
    this.isProduction = environment.production;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.open || changes.candidateId) {
      if (this.open === true) {
        if (!this.candidateId) {
          return;
        }

        this.items.final_payment = [];
        this.items.registration_payment = [];
        this.items.total_final_payment = 0;
        this.items.total_remaining = 0;
        this.items.fee_relation = [];

        this.getPaymentDetail(this.candidateId);
        this.openDrawer();
      } else if (changes.open && this.open === false) {
        this.hideDrawer();
      }
    }
  }

  ngOnDestroy(): void {
    this.clearTimers();
    document.body.classList.remove('skr-payment-drawer-open');
  }

  slipUrl(path: string): string {
    if (!path) {
      return '#';
    }

    return this.isProduction
      ? 'https://files.sokrates.co.id/' + path
      : 'https://sokrates-multitenant-development-bucket.s3.ap-southeast-1.amazonaws.com/' + path;
  }

  closeModal(): void {
    this.hideDrawer(() => {
      this.close.emit(true);
      this.ref.markForCheck();
    });
  }

  openDrawer(): void {
    this.clearTimers();
    document.body.classList.add('skr-payment-drawer-open');
    this.drawerVisible = false;
    this.ref.markForCheck();

    this.openAnimFrame = requestAnimationFrame(() => {
      this.openAnimFrame = requestAnimationFrame(() => {
        this.drawerVisible = true;
        this.ref.markForCheck();
      });
    });
  }

  hideDrawer(after?: () => void): void {
    this.clearTimers();
    this.drawerVisible = false;
    this.ref.markForCheck();

    this.closeTimer = setTimeout(() => {
      document.body.classList.remove('skr-payment-drawer-open');
      if (after) {
        after();
      }
    }, 260);
  }

  getPaymentDetail(candidateId: number): void {
    if (this.subscription.payment) {
      this.subscription.payment.unsubscribe();
    }

    this.loading.payment = true;
    this.subscription.payment = this.admissionService.candidatePaymentDetailV2(candidateId).subscribe(
      (res) => {
        if (res.status) {
          this.items.registration_payment = res.data?.registration_payment;
          this.items.final_payment = res.data?.final_payments || [];
          this.items.fee_relation = res.data?.fees || [];
          this.items.total_final_payment = res.data?.total_final_payment || 0;
          this.items.total_remaining = res.data?.total_remaining || 0;

          if (this.items.registration_payment && this.items.registration_payment.length > 0) {
            this.isPaymentGateway =
              res.data?.registration_payment[res.data?.registration_payment.length - 1].is_payment_gateway;

            if (
              this.items.registration_payment &&
              this.items.registration_payment.length > 0 &&
              this.items.registration_payment[res.data?.registration_payment.length - 1]
                .registration_payment_confirmation === null
            ) {
              this.lastPaymentNeedApproval = true;
            } else if (
              this.items.registration_payment &&
              this.items.registration_payment.length > 0 &&
              this.items.registration_payment[res.data?.registration_payment.length - 1]
                .registration_payment_confirmation !== null
            ) {
              this.lastPaymentNeedApproval = false;
            }
          }

          if (this.items.fee_relation.length > 0) {
            this.items.fee_relation.forEach((item) => {
              item.payment = item.total_payment;
            });
          }
        } else {
          this.toastr.danger(res.message, code.error.error);
        }

        this.loading.payment = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.payment = false;
        this.ref.detectChanges();
      },
    );
  }

  confirmPayment(confirm: boolean, finalPaymentItem = null, index = -1): void {
    if (this.subscription.confirmation) {
      this.subscription.confirmation.unsubscribe();
    }

    let approvalWord = '';

    if (confirm) {
      approvalWord = 'confirm';
    } else {
      approvalWord = 'reject';
    }

    // Geser drawer dulu biar popup konfirmasi tidak nutup panel Detail Pembayaran.
    this.parkDrawerForDialog();

    swal
      .fire({
        title: this.translate.instant('main.confirmation'),
        text: this.translate.instant(`Are you sure you want to ${approvalWord} this payment?`),
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#cc8800',
        confirmButtonText: this.translate.instant('OK'),
        cancelButtonText: this.translate.instant('main.cancel'),
        reverseButtons: true,
      })
      .then((result) => {
        this.restoreDrawerAfterDialog();
        if (result.isConfirmed) {
          this.loading.confirmation = true;

          if (confirm) {
            this.loading.confirm = true;

            if (index !== -1) {
              this.items.final_payment[index].loading_confirm = true;
            }
          } else if (!confirm) {
            this.loading.reject = true;

            if (index !== -1) {
              this.items.final_payment[index].loading_reject = true;
            }
          }

          this.subscription.confirmation = this.admissionService
            .confirmPaymentV2(this.candidateId, {
              is_final_payment:
                this.isFinalPayment ||
                ((this.currentStatus === 'nis_waiting' || this.currentStatus === 'completed') &&
                  this.items.total_remaining > 0),
              final_payment_record: finalPaymentItem,
              confirmation: confirm,
              fee_relations: this.items.fee_relation,
            })
            .subscribe(
              (res) => {
                if (res.status) {
                  this.confirmed.emit({
                    candidate_id: this.candidateId,
                    is_final_payment: this.isFinalPayment,
                    confirmation: confirm,
                    tag: 'payment_detail',
                  });

                  this.toastr.success(code.success.data_saved, code.success.success);
                  this.getPaymentDetail(this.candidateId);
                } else {
                  this.toastr.danger(res.message, code.error.error);
                }

                if (confirm) {
                  this.loading.confirm = false;

                  if (index !== -1) {
                    this.items.final_payment[index].loading_confirm = false;
                  }
                } else if (!confirm) {
                  this.loading.reject = false;

                  if (index !== -1) {
                    this.items.final_payment[index].loading_reject = false;
                  }
                }

                this.loading.confirmation = false;
                this.ref.detectChanges();
              },
              (err) => {
                if (confirm) {
                  this.loading.confirm = false;

                  if (index !== -1) {
                    this.items.final_payment[index].loading_confirm = false;
                  }
                } else if (!confirm) {
                  this.loading.reject = false;

                  if (index !== -1) {
                    this.items.final_payment[index].loading_reject = false;
                  }
                }

                this.toastr.danger(code.error.internal_server_error, code.error.error);
                this.loading.confirmation = false;
                this.ref.detectChanges();
              },
            );
        }
      });
  }

  openPaymentGatewayPay(data: any) {
    window.open(data, '_blank');
  }

  allowGenerateNIS(decision: boolean) {
    this.parkDrawerForDialog();
    swal
      .fire({
        icon: 'warning',
        title: 'Information',
        text: this.translate.instant(
          'other.menu_admission.candidate.list.final_payment.allow_generate_nis_confirmation',
        ),
        showCancelButton: true,
        confirmButtonText: 'Yes',
        allowOutsideClick: false,
        reverseButtons: true,
      })
      .then(async (result) => {
        this.restoreDrawerAfterDialog();
        if (result.isConfirmed) {
          this.loading.generate_nis = true;

          this.admissionService.candidateAllowGenerateNIS(this.candidateId).subscribe(
            (res) => {
              if (res.status) {
                this.toastr.success(code.success.data_saved, code.success.success);
                this.closeModal();
              } else {
                this.toastr.danger(res.message, code.error.error);
              }

              this.loading.generate_nis = false;
              this.ref.detectChanges();
            },
            (err) => {
              this.toastr.danger(code.error.internal_server_error, code.error.error);
              this.loading.generate_nis = false;
              this.ref.detectChanges();
            },
          );
        } else {
          this.loading.generate_nis = false;
          this.ref.detectChanges();
        }
      });
  }

  /** Slide drawer off-screen while SweetAlert is open (popup stays centered on table). */
  private parkDrawerForDialog(): void {
    if (!this.open) {
      return;
    }
    this.clearTimers();
    this.drawerVisible = false;
    this.ref.markForCheck();
  }

  /** Slide Detail Pembayaran back in after dialog closes. */
  private restoreDrawerAfterDialog(): void {
    if (!this.open) {
      return;
    }
    this.openDrawer();
  }

  private clearTimers(): void {
    if (this.openAnimFrame !== null) {
      cancelAnimationFrame(this.openAnimFrame);
      this.openAnimFrame = null;
    }

    if (this.closeTimer !== null) {
      clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
  }
}
