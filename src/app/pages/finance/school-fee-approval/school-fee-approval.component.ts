import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';

@Component({
  selector: 'skr-school-fee-approval',
  templateUrl: './school-fee-approval.component.html',
  styleUrls: ['./school-fee-approval.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class SchoolFeeApprovalComponent implements OnInit {
  constructor(
  ) { }

  ngOnInit(): void {
  }


}
