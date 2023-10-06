import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-test-attendance',
  templateUrl: './test-attendance.component.html',
  styleUrls: ['./test-attendance.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestAttendanceComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
