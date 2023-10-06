import { Component, OnInit } from '@angular/core';
import * as moment from 'moment';

@Component({
  selector: 'skr-daily-attendance',
  templateUrl: './daily-attendance.component.html',
  styleUrls: ['./daily-attendance.component.scss'],
})
export class DailyAttendanceComponent implements OnInit {

  today = new Date();

  constructor() { }

  ngOnInit(): void {

  }
}
