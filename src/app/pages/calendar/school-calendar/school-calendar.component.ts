import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-school-calendar',
  templateUrl: './school-calendar.component.html',
  styleUrls: ['./school-calendar.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchoolCalendarComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
