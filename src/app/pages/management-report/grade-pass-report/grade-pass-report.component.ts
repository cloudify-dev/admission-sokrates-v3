import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-grade-pass-report',
  templateUrl: './grade-pass-report.component.html',
  styleUrls: ['./grade-pass-report.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GradePassReportComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
