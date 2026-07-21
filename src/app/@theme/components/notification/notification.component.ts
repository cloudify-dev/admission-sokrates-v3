import { Component, OnInit, ChangeDetectionStrategy, Input, ChangeDetectorRef, TemplateRef, ViewChild, Output, EventEmitter } from '@angular/core';
import { formatDistanceToNow } from 'date-fns';
import { NotificationService } from '../../../@core/api/notification.service';
import { NbToastrService, NbDialogService, NbDialogRef } from '@nebular/theme';
import { AdmissionService } from '../../../@core/api/admission.service';
import { Router } from '@angular/router';
import {code} from '../../../@core/data/code';
import swal from 'sweetalert2';
@Component({
  selector: 'skr-notification',
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotificationComponent implements OnInit {
  @ViewChild('modalPayment') modalPayment: TemplateRef<any>;
  dialogRef: NbDialogRef<any>;
  @Input() notifications: any;
  @Output() onRead: EventEmitter<any> = new EventEmitter<any>();

  data = [];
  loading = {
    openNotification: false,
    payment: false,
    confirmation: false,
    page: false,
  };

  subscription = {
    updateAsRead: null,
    openContent: null,
    payment: null,
    confirmation: null,
  };

  items = {
    hide: false,
    fee_relation: [],
    final_payment: [],
    registration_payment: [],
    total_final_payment: 0,
    total_remaining: 0,
  };
  isPaymentGateway = false;
  lastPaymentNeedApproval = false;
  candidateId = null;
  open = {
    payment_detail: false,
  };
  isFinalPayment = false;

  registrationOnly = false;


  constructor(
    private notificationService: NotificationService,
    private ref: ChangeDetectorRef,
    private toastrService: NbToastrService,
    private admissionService: AdmissionService,
    private dialogService: NbDialogService,
    private router: Router,
  ) { }

  ngOnInit(): void {
  }

  markAsRead(notification: any) {
    if (this.subscription.updateAsRead) {
      this.subscription.updateAsRead.unsubscribe();
    }

    if (this.subscription.openContent) {
      this.subscription.openContent.unsubscribe();
    }

    this.loading.openNotification = true;
    this.ref.detectChanges();

    this.subscription.updateAsRead = this.notificationService.updateAsRead(notification).subscribe(
      (res) => {
        if (res.status) {
          this.loading.openNotification = false;
          this.notifications = res.data ? res.data : [];
          this.ref.detectChanges();

          const data = notification.data;
          this.candidateId = data.candidate_id;
          this.onRead.emit(this.notifications);
          // mulai routing ke halaman terkait berdasarkan data di variable notification
          // misalkan kalo menu Payment dan type final_payment, tampilkan modal payment detail

          if (data.menu === 'payment' && data.type === 'final_payment' && data.is_for_admin) {
            // tampilkan modal payment detail
            this.isFinalPayment = true;
            this.openPaymentDetail(data.candidate_id);
            this.ref.detectChanges();
          } else if (data.menu === 'payment' && data.type === 'registration_payment' && data.is_for_admin) {
            this.registrationOnly = true;
            this.isFinalPayment = false;
            this.openPaymentDetail(data.candidate_id);
            this.ref.detectChanges();
          } else if (data.menu === 'registration' && data.type === 'new' && data.is_for_admin) {
            this.router.navigate([`/pages/admission/candidate/information/${this.candidateId}/profile`]);
            this.ref.detectChanges();
          }
        } else {
          this.toastrService.danger(res.message);
          this.loading.openNotification = false;
          this.ref.detectChanges();
        }
      },
      (err) => {
        this.toastrService.danger(err.message);
        this.loading.openNotification = false;
        this.ref.detectChanges();
      },
    );
  }

  markAllAsRead() {
  }

  getRelativeTime(timestamp: string): string {
    return formatDistanceToNow(new Date(timestamp), { addSuffix: true });
  }

  openPaymentDetail(candidateId: number) {
    if (this.subscription.payment) {
      this.subscription.payment.unsubscribe();
    }

    this.loading.payment = true;
    this.subscription.payment =
      this
        .admissionService
        .candidatePaymentDetail(candidateId)
        .subscribe(res => {
          if (res.status) {

            this.items.registration_payment = res.data?.registration_payment ? [res.data?.registration_payment] : [];
            this.items.final_payment = res.data?.final_payments || [];
            this.items.fee_relation = res.data?.fees || [];
            this.items.total_final_payment = res.data?.total_final_payment || 0;
            this.items.total_remaining = res.data?.total_remaining || 0;

            if (this.items.registration_payment.length > 0) {
              this.isPaymentGateway = res.data?.registration_payment.is_payment_gateway;

              // registration payment
              if (this.items.registration_payment && this.items.registration_payment.length > 0 && this.items.registration_payment[0].registration_payment_confirmation === null) {
                this.lastPaymentNeedApproval = true;
              } else if (this.items.registration_payment && this.items.registration_payment.length > 0 && this.items.registration_payment[0].registration_payment_confirmation !== null) {
                this.lastPaymentNeedApproval = false;
              }
            }

            if (res.data.last_final_payment) {
              this.items.hide = res.data.last_final_payment.confirmed !== null && res.data.last_final_payment.rejected !== null;
              this.isPaymentGateway = res.data?.last_final_payment.is_payment_gateway;

              if (res.data.last_final_payment.confirmed === null && res.data.last_final_payment.rejected === null) {
                this.lastPaymentNeedApproval = true;
              } else {
                this.lastPaymentNeedApproval = false;
              }
            }

            if (this.items.fee_relation.length > 0) {
              this.items.fee_relation.forEach(item => {
                item.payment = item.fee_amount - item.remaining;
              });
            }

            this.openModal(this.modalPayment);

          } else {
            this.toastrService.danger(res.message);
          }
          this.loading.payment = false;
          this.ref.detectChanges();
        }, err => {
          this.toastrService.danger(err.message);
          this.loading.payment = false;
          this.ref.detectChanges();
        });
  }

  openModal(template: TemplateRef<any>) {
    this.dialogRef = this.dialogService.open(template, { context: 'Additional data passed to dialog' });
  }

  closeModal(tag: string, item) {
    if (tag === 'payment_detail') {
      this.open.payment_detail = !item;
    }
  }

  confirmPayment(confirm: boolean): void {
    if (this.subscription.confirmation) {
      this.subscription.confirmation.unsubscribe();
    }

    this.loading.confirmation = true;
    this.subscription.confirmation =
      this
        .admissionService
        .confirmPayment(
          this.candidateId, {
            is_final_payment: this.isFinalPayment,
            confirmation: confirm,
          })
        .subscribe(res => {
          if (res.status) {
            this.toastrService.success(code.success.data_saved, code.success.success);
            if (this.dialogRef) {
              this.dialogRef.close();
            }
          } else {
            this.toastrService.danger(res.message, code.error.error);
          }
          this.loading.confirmation = false;
          this.ref.detectChanges();
        }, err => {
          this.toastrService.danger(code.error.internal_server_error, code.error.error);
          this.loading.confirmation = false;
          this.ref.detectChanges();
        });
  }
}
