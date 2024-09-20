import { Component, OnInit, ChangeDetectionStrategy, Input, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { formatDistanceToNow } from 'date-fns';
import { NotificationService } from '../../../@core/api/notification.service';
import { NbToastrService, NbDialogService } from '@nebular/theme';
import { AdmissionService } from '../../../@core/api/admission.service';
@Component({
  selector: 'skr-notification',
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotificationComponent implements OnInit {
  @ViewChild('modalPayment') modalPayment: TemplateRef<any>;
  @Input() notifications: any;

  data = [];
  loading = {
    openNotification: false,
    payment: false,
  };

  subscription = {
    updateAsRead: null,
    openContent: null,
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
  isPaymentGateway = false;
  lastPaymentNeedApproval = false;
  candidateId = null;
  open = {
    payment_detail: false,
  };
  isFinalPayment = false;


  constructor(
    private notificationService: NotificationService,
    private ref: ChangeDetectorRef,
    private toastrService: NbToastrService,
    private admissionService: AdmissionService,
    private dialogService: NbDialogService,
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

          // mulai routing ke halaman terkait berdasarkan data di variable notification
          // misalkan kalo menu Payment dan type final_payment, tampilkan modal payment detail

          if (data.menu === 'payment' && data.type === 'final_payment') {
            // tampilkan modal payment detail
            this.isFinalPayment = true;
            this.openPaymentDetail(data.candidate_id);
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
    this.dialogService.open(template, { context: 'Additional data passed to dialog' });
  }

  closeModal(tag: string, item) {
    if (tag === 'payment_detail') {
      this.open.payment_detail = !item;
    }
  }
}
