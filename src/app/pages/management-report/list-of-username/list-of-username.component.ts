import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-list-of-username',
  templateUrl: './list-of-username.component.html',
  styleUrls: ['./list-of-username.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ListOfUsernameComponent implements OnInit {

  tabs = [
    {
      title: 'Student & Parent',
      route: '/pages/management-reports/list-of-username/student-and-parent',
      icon: 'person-outline',
      responsive: true,
    },
    {
      title: 'Staff',
      route: '/pages/management-reports/list-of-username/staff',
      icon: 'person-outline',
      responsive: true,
    },
  ];

  constructor() { }

  ngOnInit(): void {
  }

}
