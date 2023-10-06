import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-admission-fee-transaction',
  templateUrl: './admission-fee-transaction.component.html',
  styleUrls: ['./admission-fee-transaction.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdmissionFeeTransactionComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
