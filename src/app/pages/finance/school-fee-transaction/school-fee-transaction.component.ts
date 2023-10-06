import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-school-fee-transaction',
  templateUrl: './school-fee-transaction.component.html',
  styleUrls: ['./school-fee-transaction.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchoolFeeTransactionComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
