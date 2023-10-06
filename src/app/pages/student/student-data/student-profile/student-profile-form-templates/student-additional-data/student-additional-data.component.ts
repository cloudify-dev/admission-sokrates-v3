import {ChangeDetectionStrategy, Component, Input, OnInit} from '@angular/core';
import {FormGroup} from '@angular/forms';

@Component({
  selector: 'skr-student-additional-data-form-data',
  templateUrl: './student-additional-data.component.html',
  styleUrls: ['./student-additional-data.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentAdditionalDataFormDataComponent implements OnInit {

  @Input() student: any;

  studentAdditionalData: any;

  constructor() {
    this.student = new FormGroup({});
    this.studentAdditionalData = new FormGroup({});
  }

  ngOnInit() {
    this.initStudentProfile();
  }

  initStudentProfile() {
    this.studentAdditionalData = this.student.student_additional_data || [];
  }
}
