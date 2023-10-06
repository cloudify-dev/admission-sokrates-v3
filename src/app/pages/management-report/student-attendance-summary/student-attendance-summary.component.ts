import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-student-attendance-summary',
  templateUrl: './student-attendance-summary.component.html',
  styleUrls: ['./student-attendance-summary.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentAttendanceSummaryComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
