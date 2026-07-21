import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, EventEmitter, TemplateRef, ViewChild, Input, Output } from '@angular/core';
import { Router } from '@angular/router';
import { NbDialogRef, NbToastrService } from '@nebular/theme';
import { NotificationService } from '../../../@core/api/notification.service';
import { NotificationModel } from '../../../@core/data/notification';
import { code } from '../../../@core/data/code';

@Component({
  selector: 'skr-notification',
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotificationComponent implements OnInit {
  @ViewChild('modalPayment')
  modalPayment!: TemplateRef<any>;
  dialogRef!: NbDialogRef<any>;
  @Output() onRead: EventEmitter<any> = new EventEmitter<any>();

  notifications: NotificationModel[] = [];
  loading = false;

  constructor(
    private notificationService: NotificationService,
    private router: Router,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.fetchNotifications();
  }

  fetchNotifications(): void {
    this.loading = true;

    this.notificationService.getList(4).subscribe(
      (res) => {
        if (res.status) {
          this.notifications = res.data || [];
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading = false;
        this.ref.detectChanges();
      },
      () => {
        this.loading = false;
        this.ref.detectChanges();
      },
    );
  }

  onNotificationClick(notification: NotificationModel): void {
    if (!notification.is_read) {
      this.notificationService.markAsRead(4, notification.pk, notification.sk).subscribe();
    }

    const link = notification.data?.link;
    if (link) {
      this.router.navigateByUrl(link);
    }
  }

  viewAll(): void {
    this.router.navigate(['/pages/notification']);
  }

  notificationIcon(type: string): string {
    const iconMap: Record<string, string> = {
      registration_payment: 'credit-card-outline',
      payment_registration_confirmation_waiting: 'clock-outline',
      payment_final_confirmation_waiting: 'clock-outline',
      candidate: 'people-outline',
      test: 'file-text-outline',
    };
    return iconMap[type] || 'bell-outline';
  }

  notificationStatus(type: string): string {
    const statusMap: Record<string, string> = {
      registration_payment: 'warning',
      payment_registration_confirmation_waiting: 'info',
      payment_final_confirmation_waiting: 'info',
    };
    return statusMap[type] || 'primary';
  }
}
