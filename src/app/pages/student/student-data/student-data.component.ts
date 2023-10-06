import {ChangeDetectionStrategy, Component, OnInit} from '@angular/core';

@Component({
  selector: 'skr-student-data',
  templateUrl: './student-data.component.html',
  styleUrls: ['./student-data.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentDataComponent implements OnInit {

  constructor() {
  }

  ngOnInit(): void {
  }

}
