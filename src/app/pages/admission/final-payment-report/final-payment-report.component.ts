import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-final-payment-report-list',
  templateUrl: './final-payment-report.component.html',
  styleUrls: ['./final-payment-report.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FinalPaymentReportComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
