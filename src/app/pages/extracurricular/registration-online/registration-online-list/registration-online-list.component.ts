import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {code} from '../../../../@core/data/code';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {ExtracurricularService} from '../../../../@core/api/extracurricular.service';
import {AuthService} from '../../../../@core/api/auth.service';


@Component({
  selector: 'skr-registration-online-list',
  templateUrl: './registration-online-list.component.html',
  styleUrls: ['./registration-online-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegistrationOnlineListComponent implements OnInit {

  userID: number;
  studentIds = [];
  mboh = [];
  data: any;
  schoolData;
  schedule = [];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private exculService: ExtracurricularService,
    private authService: AuthService,
  ) { }

  ngOnInit(): void {
    this.check();
  }

  check() {
    this.authService.check()
      .subscribe(response => {
        this.getUser();
      }, error => {
        this.toastr.danger(code.error.internal_server_error);
      });
  }

  getUser() {
    this.authService.getUser()
      .subscribe(response => {
        this.userID = response.user_id;
        this.studentIds = response.student_ids;
        this.getData();
        // this.getUserDetail();
      }, error => {
        this.toastr.danger(code.error.internal_server_error);
      });
  }

  getData() {
    const body = {
      student_id: this.studentIds,
    };
    this.exculService.exculOnlineList(body).subscribe(response => {
      this.mboh = response.data;
      this.schoolData = response.data[0];
      this.ref.detectChanges();
    }, error => {
      this.toastr.danger(code.error.internal_server_error);
    });
  }

  regist(exculID) {
    this.exculService.regisExcul(exculID, 15751).subscribe(response => {
      if (response.status) {
        this.toastr.success('Extracurricular Registered Successfully', code.success);
        this.ref.detectChanges();
      }
    }, error => {
      this.toastr.danger(code.error.internal_server_error);
    });
  }
}
