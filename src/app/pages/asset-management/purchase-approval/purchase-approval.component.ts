import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'skr-purchase-approval',
  templateUrl: './purchase-approval.component.html',
  styleUrls: ['./purchase-approval.component.scss'],
})
export class PurchaseApprovalComponent implements OnInit {

  error = null;

  constructor() { }

  ngOnInit(): void {
  }

}
