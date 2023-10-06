import {ChangeDetectionStrategy, Component, Input, OnInit} from '@angular/core';
import {FormGroup} from '@angular/forms';

@Component({
  selector: 'skr-student-achievement-form-data',
  templateUrl: './student-achievement.component.html',
  styleUrls: ['./student-achievement.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentAchievementFormDataComponent implements OnInit {

  @Input() student: any;

  studentAchievement: any;

  constructor() {
    this.student = new FormGroup({});
    this.studentAchievement = new FormGroup({});
  }

  ngOnInit() {
    this.initStudentProfile();
  }

  initStudentProfile() {
    this.studentAchievement = this.student.student_achievement || [];
  }
}
