import { Component, OnInit, ChangeDetectionStrategy, Input } from '@angular/core';
import { formatDistanceToNow } from 'date-fns';

@Component({
  selector: 'skr-notification',
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotificationComponent implements OnInit {
  @Input() notifications: any;

  data = [];

  constructor() { }

  ngOnInit(): void {
  }

  markAsRead(notification: any) {
  }

  markAllAsRead() {
  }

  getRelativeTime(timestamp: string): string {
    return formatDistanceToNow(new Date(timestamp), { addSuffix: true });
  }

}
