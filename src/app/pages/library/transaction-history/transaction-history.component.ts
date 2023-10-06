import {Component, OnInit, ChangeDetectionStrategy} from '@angular/core';

@Component({
  selector: 'skr-transaction-history',
  templateUrl: './transaction-history.component.html',
  styleUrls: ['./transaction-history.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TransactionHistoryComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
