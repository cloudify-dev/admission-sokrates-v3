import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { NbToastrService } from '@nebular/theme';
import { NotificationService } from '../../../@core/api/notification.service';
import { NotificationModel } from '../../../@core/data/notification';
import { code } from '../../../@core/data/code';

interface GroupedNotifications {
  label: string;
  items: NotificationModel[];
}

@Component({
  selector: 'skr-notification-list',
  templateUrl: './notification-list.component.html',
  styleUrls: ['./notification-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotificationListComponent implements OnInit {
  groups: GroupedNotifications[] = [];
  loading = false;
  notifications: NotificationModel[] = [];

  constructor(
    private notificationService: NotificationService,
    private router: Router,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.fetchNotifications();
  }

  fetchNotifications(): void {
    this.loading = true;
    this.ref.detectChanges();

    this.notificationService.getList(4).subscribe(
      (res) => {
        if (res.status) {
          this.notifications = res.data || [];
          this.groupNotifications();
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading = false;
        this.ref.detectChanges();
      },
      () => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading = false;
        this.ref.detectChanges();
      },
    );
  }

  private groupNotifications(): void {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const yesterday = new Date(today.getTime() - 86400000);
    const thisWeekStart = new Date(today.getTime() - today.getDay() * 86400000);

    const groups: { label: string; threshold: number; items: NotificationModel[] }[] = [
      { label: 'Today', threshold: today.getTime(), items: [] },
      { label: 'Yesterday', threshold: yesterday.getTime(), items: [] },
      { label: 'This Week', threshold: thisWeekStart.getTime(), items: [] },
      { label: 'Older', threshold: 0, items: [] },
    ];

    for (const n of this.notifications) {
      const t = new Date(n.notification_timestamp).getTime();
      if (t >= today.getTime()) {
        groups[0].items.push(n);
      } else if (t >= yesterday.getTime()) {
        groups[1].items.push(n);
      } else if (t >= thisWeekStart.getTime()) {
        groups[2].items.push(n);
      } else {
        groups[3].items.push(n);
      }
    }

    this.groups = groups
      .filter((g) => g.items.length > 0)
      .map((g) => ({ label: g.label, items: g.items }));
  }

  onNotificationClick(notification: NotificationModel): void {
    if (!notification.is_read) {
      this.notificationService.markAsRead(4, notification.pk, notification.sk).subscribe(
        (res) => {
          if (res.status) {
            notification.is_read = true;
            this.ref.detectChanges();
          }
        },
      );
    }

    const link = notification.data?.link;
    if (link) {
      this.router.navigateByUrl(link);
    }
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
