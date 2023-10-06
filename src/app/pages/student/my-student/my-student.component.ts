import {ChangeDetectionStrategy, Component, OnInit} from '@angular/core';

@Component({
  selector: 'skr-my-student',
  templateUrl: './my-student.component.html',
  styleUrls: ['./my-student.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MyStudentComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
