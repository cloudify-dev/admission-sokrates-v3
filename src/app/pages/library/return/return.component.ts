import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-return',
  templateUrl: './return.component.html',
  styleUrls: ['./return.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReturnComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
