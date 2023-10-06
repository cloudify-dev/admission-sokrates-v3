import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-survey-report',
  templateUrl: './survey-report.component.html',
  styleUrls: ['./survey-report.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SurveyReportComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
