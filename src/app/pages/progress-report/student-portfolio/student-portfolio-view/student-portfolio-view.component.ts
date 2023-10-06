import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {code} from '../../../../@core/data/code';
import {AuthService} from '../../../../@core/api/auth.service';
import {AcademicService} from '../../../../@core/api/academic.service';
import {NbToastrService} from '@nebular/theme';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {SortDirection} from '@swimlane/ngx-datatable';
import {StudentService} from '../../../../@core/api/student.service';


@Component({
  selector: 'skr-student-portfolio-view',
  templateUrl: './student-portfolio-view.component.html',
  styleUrls: ['./student-portfolio-view.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentPortfolioViewComponent implements OnInit {

  @ViewChild('tableStudentPortfolio') tableStudentPortfolio;

  error = {
    init: null,
  };

  loading = {
    init: true,
    get_subject: false,
    get_student_portfolio_list: 0,
    post_comment: false,
  };

  subscriber = {
    get_subject: null,
    me: null,
    get_studentPortfolioList: null,
    post_comment: null,
  };

  name = null;
  profileImage = null;
  nickname = null;
  userDetail = null;
  showComponent = false;

  paramForm: FormGroup;

  subjects = null;
  selectedSubject = null;

  pageParam = new PageParam({
    sorts: [
      {prop: 'publish_date', dir: SortDirection.asc},
    ],
  });

  studentPortfolioList = [];
  cache = {};

  comments = [];
  newComment = null;

  constructor(
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private authService: AuthService,
    private subjectService: AcademicService,
    private studentService: StudentService,
  ) {}

  ngOnInit(): void {
    this.initParamForm();
    this.initProfile();
    this.me();
  }

  initParamForm(): void {
    this.paramForm = new FormGroup({
      'academic_year': new FormControl(null),
      'academic_calendar_id': new FormControl(null),
      'period_id': new FormControl(null),
      'school_location_id': new FormControl(null),
      'school_level_id': new FormControl(null),
      'year_level_id': new FormControl(null),
      'pathway_id': new FormControl(null),
      'class_id': new FormControl(null),
      'subject_id': new FormControl(null),
      'student_id': new FormControl(null),
      'list': new FormControl(false),
    });
  }

  initProfile() {
    this.authService.accountProfileGet()
      .subscribe(res => {
        if (res.status) {
          this.generateNickname(res.data.name);
          this.name = res.data.name;
          this.profileImage = res.data.photo_url;
        } else {
          this.error.init = res.message;
        }

        this.loading.init = false;
        this.ref.detectChanges();
      }, err => {
        this.loading.init = false;
        this.error.init = code.error.internal_server_error;
        this.ref.detectChanges();
      });
  }

  me(): void {
    if (this.subscriber.me) {
      this.subscriber.me.unsubscribe();
    }

    this.subscriber.me =
      this
        .authService
        .check()
        .subscribe(res => {
          if (res.status) {
            this.userDetail = res.data;
            this.paramForm.get('student_id').setValue(+res.data.student_ids);
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.ref.detectChanges();
        });
  }

  generateNickname(name: string) {
    this.nickname = '';
    const names = name.split(' ').slice(0, 2);
    for (let i = 0; i < 2; i++) {
      if (!names[i]) {
        continue;
      }
      this.nickname += names[i].substr(0, 1);
    }
  }

  onChangeAcademicYearFrom(item) {
    this.paramForm.controls['academic_year'].markAsTouched();
    this.paramForm.controls['academic_year'].setValue(item ? item.academic_year : null);

    this.paramForm.controls['period_id'].markAsTouched();
    this.paramForm.controls['period_id'].setValue(item ? item.period_id : null);

    this.paramForm.controls['subject_id'].setValue(null);
    this.getSubject();
  }

  onChangeSubject(item): void {
    if (this.showComponent === true) {
      this.toggleComponent();
    }
    this.paramForm.controls['subject_id'].markAsTouched();
    this.paramForm.controls['subject_id'].setValue(item ? item.subject_id : null);
    this.getStudentPortfolioList();
  }

  getSubject() {
    this.loading.get_subject = true;

    if (this.subscriber.get_subject) {
      this.subscriber.get_subject.unsubscribe();
    }

    this.subscriber.get_subject =
      this.subjectService.subjectFilteredStudent(this.paramForm.value)
        .subscribe(response => {
          if (response.status) {
            this.subjects = response.data;
            this.ref.detectChanges();
          } else {
            this.toastr.danger(response.message, code.error.error);
          }
          this.loading.get_subject = false;
          this.ref.detectChanges();
        }, error => {
          this.loading.get_subject = false;
          this.toastr.danger(error, code.error.error);
          this.ref.detectChanges();
        });
  }

  getStudentPortfolioList() {
    this.loading.get_subject = true;
    this.subscriber.get_subject =
      this.studentService.getStudentPortfolioListPublished(this.paramForm.value)
        .subscribe(response => {
          if (response.status) {
            this.toggleComponent();
            this.studentPortfolioList = response.data;
          } else {
            this.toastr.danger(response.message, code.error.error);
          }
          this.loading.get_subject = false;
          this.ref.detectChanges();
        }, error => {
          this.loading.get_subject = false;
          this.toastr.danger(error, code.error.error);
          this.ref.detectChanges();
        });
  }

  toggleComponent() {
    this.showComponent = !this.showComponent;
  }

}
