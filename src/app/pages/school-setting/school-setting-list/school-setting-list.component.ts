import { Component, OnInit } from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'skr-school-setting-list',
  templateUrl: './school-setting-list.component.html',
  styleUrls: ['./school-setting-list.component.scss'],
})
export class SchoolSettingListComponent implements OnInit {

  tabs: any[] = [
    {
      title: 'Academic Calendar',
      route: '/pages/school-setting/list/academic',
      icon: 'calendar-outline',
      responsive: true,
    },
    {
      title: 'Subject',
      route: '/pages/school-setting/list/subject',
      icon: 'book-outline',
      responsive: true,
    },
  ];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
  ) { }

  ngOnInit(): void {
  }

  onAddData() {
    this.router.navigate([`../form`], {relativeTo: this.route});
  }

}
