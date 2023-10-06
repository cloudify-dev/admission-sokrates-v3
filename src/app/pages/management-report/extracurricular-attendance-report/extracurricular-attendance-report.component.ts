import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-extracurricular-attendance-report',
  templateUrl: './extracurricular-attendance-report.component.html',
  styleUrls: ['./extracurricular-attendance-report.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExtracurricularAttendanceReportComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
