import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-private-message',
  templateUrl: './private-message.component.html',
  styleUrls: ['./private-message.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PrivateMessageComponent implements OnInit {

  tabs = [
    {
      title: 'Support',
      route: '/pages/private-message/support',
      icon: 'flip-2-outline',
      responsive: true,
    },
    {
      title: 'Compose',
      route: '/pages/private-message/compose',
      icon: 'email',
      responsive: true,
    },
    {
      title: 'Inbox',
      route: '/pages/private-message/inbox',
      icon: 'inbox-outline',
      responsive: true,
    },
    {
      title: 'Sent',
      route: '/pages/private-message/sent',
      icon: 'email-outline',
      responsive: true,
    },
    {
      title: 'Trash',
      route: '/pages/private-message/trash',
      icon: 'trash-2-outline',
      responsive: true,
    },
  ];

  constructor() { }

  ngOnInit(): void {
  }

}
