import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-view-schedule',
  templateUrl: './view-schedule.component.html',
  styleUrls: ['./view-schedule.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ViewScheduleComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
