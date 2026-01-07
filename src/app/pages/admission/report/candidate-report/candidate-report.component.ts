import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-candidate-report',
  templateUrl: './candidate-report.component.html',
  styleUrls: ['./candidate-report.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CandidateReportComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
