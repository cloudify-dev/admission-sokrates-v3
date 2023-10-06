import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-management-report',
  templateUrl: './management-report.component.html',
  styleUrls: ['./management-report.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ManagementReportComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
