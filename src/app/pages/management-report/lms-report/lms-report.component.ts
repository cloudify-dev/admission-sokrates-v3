import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-lms-report',
  templateUrl: './lms-report.component.html',
  styleUrls: ['./lms-report.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LmsReportComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
