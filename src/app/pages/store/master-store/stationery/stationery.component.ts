import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-stationery',
  templateUrl: './stationery.component.html',
  styleUrls: ['./stationery.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StationeryComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
