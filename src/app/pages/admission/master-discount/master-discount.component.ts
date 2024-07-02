import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-master-discount',
  templateUrl: './master-discount.component.html',
  styleUrls: ['./master-discount.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasterDiscountComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
