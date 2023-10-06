import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {StudentService} from '../../../../@core/api/student.service';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {AuthService} from '../../../../@core/api/auth.service';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-progress-report-summary-view',
  templateUrl: './progress-report-summary-view.component.html',
  styleUrls: ['./progress-report-summary-view.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProgressReportSummaryViewComponent implements OnInit {

  userUuid: any;
  data = [];
  listSubject = [];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private studentService: StudentService,
    private authService: AuthService,

  ) { }

  ngOnInit(): void {
    this.getUser();
  }

  getUser() {
    this.authService.getUser()
      .subscribe(response => {
        this.userUuid = response.user_uuid;
        this.getReportSummary();
      }, error => {
        this.toastr.danger(code.error.internal_server_error);
      });
  }

  getReportSummary() {
    this.userUuid = 'c14148f0-8c25-476d-92a9-02fb4773788e';
    this.studentService.getReportSummary(this.userUuid, false, false)
      .subscribe(res => {
        this.data = res.data;
        this.getSubjectList();
        this.ref.detectChanges();
        // console.log(this.data)
      }, error => {
        this.toastr.danger(code.error.internal_server_error);
      });
  }

  getSubjectList() {
    let idx = 0;
    let totalSubject = 0;
    let totalIdx;
    // for (const x of this.data) {
        for (const y of this.data[0].subjects) {
          if (totalSubject < y.competency.length) {
            totalSubject = y.competency.length;
            totalIdx = idx;
          }
          idx++;
        }
    // }
    // console.log(totalIdx, totalSubject)
    // console.log(this.data[0].subjects[totalIdx])
    for (const a of this.data[0].subjects[totalIdx].competency) {
      this.listSubject.push(a.competency_name);
    }
    // console.log(this.listSubject)

  }

}
