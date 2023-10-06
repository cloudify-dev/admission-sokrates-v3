import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {StudentDataService} from '../../../@core/api/student-data.service';
import {ActivatedRoute, Router} from '@angular/router';
import {code} from '../../../@core/data/code';
import {NbToastrService} from '@nebular/theme';

@Component({
  selector: 'skr-student-my-profile',
  templateUrl: './student-my-profile.component.html',
  styleUrls: ['./student-my-profile.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentMyProfileComponent implements OnInit {

  activeTabId = null;
  activeStudentTab = {
    '1': true,
    '2': false,
    '3': false,
    '4': false,
    '5': false,
    '6': false,
  };


  studentActiveIdx = 0;
  students = [];

  error = null;
  loading = {
    students: true,
  };

  constructor(
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private studentService: StudentDataService,
  ) {
  }

  ngOnInit(): void {
    this.error = null;
    this.loading.students = true;
    this.ref.detectChanges();

    this.studentService
      .getMyProfile()
      .subscribe(res => {
        if (res.status) {
          this.students = res.data;
          this.studentActiveIdx = 0;
          this.loading.students = false;

          if (this.students.length === 0) {
            this.error = 'no student';
          }
        } else {
          this.loading.students = false;
          this.error = res.message;
          this.toastr.danger(res.message, code.error.error);
        }
        this.ref.detectChanges();
      }, err => {
        this.loading.students = false;
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
      });
  }

  onChangeTab(event) {
    this.activeTabId = event.tabId;
    this.studentActiveIdx = this.students.findIndex(i => +i.student_id === +event.tabId);
  }


  onChangeStudentTab(event) {
    this.setActiveTab(event.tabId);
  }

  setActiveTab(tabId) {
    for (const tabId_ of Object.keys(this.activeStudentTab)) {
      this.activeStudentTab[tabId_] = tabId === tabId_;
    }
  }
}
