import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-score-report',
  templateUrl: './score-report.component.html',
  styleUrls: ['./score-report.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScoreReportComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
