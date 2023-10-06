import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'skr-student-additional-data',
  templateUrl: './student-additional-data.component.html',
  styleUrls: ['./student-additional-data.component.scss'],
})
export class StudentAdditionalDataComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  tabs: any[] = [
    {
      title: 'Medical Record',
      route: '/pages/student/student-additional-data/medical-record',
      responsive: true,
    },
    {
      title: 'Achievement',
      route: '/pages/student/student-additional-data/achievement',
      responsive: true,
    },
    {
      title: 'Internship',
      route: '/pages/student/student-additional-data/internship',
      responsive: true,
    },
    {
      title: 'Organization History',
      route: '/pages/student/student-additional-data/organization-history',
      responsive: true,
    },
    {
      title: 'Others Data',
      route: '/pages/student/student-additional-data/others-data',
      responsive: true,
      },
  ];
}

