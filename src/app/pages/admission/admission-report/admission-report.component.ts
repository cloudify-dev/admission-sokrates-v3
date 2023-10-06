import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-admission-report',
  templateUrl: './admission-report.component.html',
  styleUrls: ['./admission-report.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdmissionReportComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
