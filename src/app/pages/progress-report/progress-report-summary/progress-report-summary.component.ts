import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-progress-report-summary',
  templateUrl: './progress-report-summary.component.html',
  styleUrls: ['./progress-report-summary.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProgressReportSummaryComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
