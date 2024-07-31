import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-waiting',
  templateUrl: './waiting-list.component.html',
  styleUrls: ['./waiting-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WaitingListComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
