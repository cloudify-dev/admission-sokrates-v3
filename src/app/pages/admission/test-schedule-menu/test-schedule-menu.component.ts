import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-test-schedule-menu',
  templateUrl: './test-schedule-menu.component.html',
  styleUrls: ['./test-schedule-menu.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestScheduleMenuComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
