import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {SortDirection, SortType, SelectionType} from '@swimlane/ngx-datatable';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import * as moment from 'moment';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {SchoolGalleryNewsletterModel} from '../../../../@core/data/school-gallery-newsletter';
import {code} from '../../../../@core/data/code';
import {StudentService} from '../../../../@core/api/student.service';
import {NbToastrService} from '@nebular/theme';
import {ApiModel} from '../../../../@core/data/api';
import {SchoolGalleryAlbumModel} from '../../../../@core/data/school-gallery-album';

@Component({
  selector: 'skr-student-portfolio-list',
  templateUrl: './student-portfolio-list.component.html',
  styleUrls: ['./student-portfolio-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentPortfolioListComponent implements OnInit {

  @ViewChild('tableStudentPortfolio') tableStudentPortfolio;
  @ViewChild('modalMassEdit') modalMassEdit: any;


  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private ref: ChangeDetectorRef,
    private studentService: StudentService,
    private toastr: NbToastrService,
    private modalService: NgbModal,
  ) {}

  ngOnInit(): void {
    this.initParamForm();
    this.initEditForm();
  }

  paramForm: FormGroup;
  editForm: FormGroup;

  pageParam = new PageParam({
    sorts: [
      {prop: 'publish_date', dir: SortDirection.asc},
    ],
  });

  studentPortfolioList = [];
  cache = {};
  error = null;

  isDisabled = {
    getStudent: false,
  };

  subscriber = {
    get_studentPortfolioList: null,
    getStudent: null,
    delete: null,
    search: null,
  };

  loading = {
    get_student_portfolio_list: null,
    getStudent: null,
    delete: [],
    save: null,
  };

  students = [];

  selectedStudent = [];
  studentsToEdit = [];
  SelectionType = SelectionType;

  onSelect(item) {
    this.studentsToEdit = item.selected;
    for (const i in this.studentPortfolioList) {
      if (this.studentPortfolioList[i]) {
        let changed = false;
        for (const selected of item.selected) {
          if (selected.portfolio_id === this.studentPortfolioList[i].portfolio_id) {
            this.studentPortfolioList[i].checked = true;
            changed = true;
          }
        }
        if (changed === false) {
          this.studentPortfolioList[i].checked = false;
        }
      }
    }

    for (const i in this.studentPortfolioList) {
      if (this.studentPortfolioList[i].checked !== true || !this.studentPortfolioList[i].checked) {
        this.studentPortfolioList[i].checked = false;
      }
    }
  }

  openDialog() {
    this.modalService.open(this.modalMassEdit, {
      size: 'l',
      centered: true,
    });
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
    });
  }

  initEditForm(): void {
    this.editForm = new FormGroup({
      'activity_name': new FormControl(null),
      'activity_date': new FormControl(null),
    });
  }

  onChangeAcademicYearFrom(item) {
    this.paramForm.controls['academic_year'].markAsTouched();
    this.paramForm.controls['academic_year'].setValue(item ? item.academic_year : null);

    this.paramForm.controls['period_id'].markAsTouched();
    this.paramForm.controls['period_id'].setValue(item ? item.period_id : null);

  }

  onChangeClass(item): void {
    this.paramForm.controls['class_id'].markAsTouched();
    this.paramForm.controls['class_id'].setValue(item ? item.class_id : null);

    this.paramForm.controls['school_level_id'].markAsTouched();
    this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.paramForm.controls['year_level_id'].markAsTouched();
    this.paramForm.controls['year_level_id'].setValue(item ? item.year_level_id : null);

    this.paramForm.controls['school_location_id'].markAsTouched();
    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.paramForm.controls['academic_calendar_id'].markAsTouched();
    this.paramForm.controls['academic_calendar_id'].setValue(item ? item.academic_calendar_id : null);

  }

  onChangeSubject(item): void {
    this.paramForm.controls['subject_id'].markAsTouched();
    this.paramForm.controls['subject_id'].setValue(item ? item.subject_id : null);

    this.setPageStudentPortfolio(null, true);
    this.getStudent();
  }

  onChangeStudent(item): void {
    this.paramForm.controls['student_id'].markAsTouched();
    this.paramForm.controls['student_id'].setValue(item ? item.student_id : null);
    this.setPageStudentPortfolio(null, true);
  }

  onChangeActivityname(item) {
    this.editForm.controls['activity_name'].setValue(item.target.value);
  }

  onChangeActivityDate(item) {
    this.editForm.controls['activity_date'].setValue(moment(new Date(item)).toISOString());
  }

  getStudent() {
    this.loading.getStudent = true;

    if (this.subscriber.getStudent) {
      this.subscriber.getStudent.unsubscribe();
    }

    this.subscriber.getStudent = this.studentService.getStudentPortfolioAddList({
      academic_year: this.paramForm.get('academic_year').value,
      period_id: this.paramForm.get('period_id').value,
      school_level_id: this.paramForm.get('school_level_id').value,
      school_location_id: this.paramForm.get('school_location_id').value,
      year_level_id: this.paramForm.get('year_level_id').value,
      pathway_id: this.paramForm.get('pathway_id').value,
      class_id: this.paramForm.get('class_id').value,
      subject_id: this.paramForm.get('subject_id').value,
    })
      .subscribe(response => {
        if (response.status) {
          this.students = response.data;
        } else {
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading.getStudent = false;
        this.ref.detectChanges();
      }, error => {
        this.loading.getStudent = false;
        this.toastr.danger(error);
        this.ref.detectChanges();
      });
  }

  onClickAddPortfolio(): void {
    this.router.navigate([`../add`], {relativeTo: this.route});
  }

  onClickEditPortfolio(): void {
    // console.log('123');
  }

  onClickEditPortfolioDetail(portfolio_id): void {
    this.router.navigate([`../edit/${portfolio_id}`], {relativeTo: this.route});
  }

  onClickDeletePortfolio(portfolio_id): void {
    this.loading.delete[portfolio_id] = true;
    this.studentService.deleteStudentPortfolio(portfolio_id)
      .subscribe((response: ApiModel<SchoolGalleryAlbumModel>) => {
        if (response.status) {
          const index = this.studentPortfolioList.findIndex((portfolio) => portfolio.portfolio_id === portfolio_id);
          if (index !== -1) {
            this.studentPortfolioList.splice(index, 1);
            this.toastr.success('Delete Successful', code.success.success);
            this.ref.detectChanges();

          }
        } else {
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading.delete[portfolio_id] = false;
        this.ref.detectChanges();
      }, (error) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.delete[portfolio_id] = false;
        this.ref.detectChanges();
      });
  }

  setPageSortStudentPortfolio($event) {
    if (!$event) {
      return;
    }
    this.pageParam.sorts = $event.sorts;
    this.setPageStudentPortfolio(null, true);
  }

  setPageStudentPortfolio(pageInfo: PageInfo = null, reset: boolean = false) {
    if (reset) {
      pageInfo = this.pageParam.resetPage(this.tableStudentPortfolio.pageSize);
      this.studentPortfolioList = [];
      this.cache = {};
    }
    this.pageParam.fromPageInfo(pageInfo);
    if (this.cache[this.pageParam.page_number]) {
      return;
    }
    this.cache[this.pageParam.page_number] = true;

    this.loading.get_student_portfolio_list++;
    this.ref.detectChanges();

    if (this.subscriber.get_studentPortfolioList) {
      this.subscriber.get_studentPortfolioList.unsubscribe();
    }

    this.subscriber.get_studentPortfolioList = this.getStudentPortfolioList().subscribe(
      (pagedData) => {
        if (!pagedData) {
          this.loading.get_student_portfolio_list--;
          this.ref.detectChanges();
          return;
        }
        this.pageParam.total_elements = pagedData.page.total_elements;
        if (!this.studentPortfolioList || this.studentPortfolioList.length === 0) {
          this.studentPortfolioList = new Array<any>(pagedData.page.total_elements || 0);
        }

        const start = pagedData.page.offset - pagedData.page.size;
        const data = [...this.studentPortfolioList];
        data.splice(start, pagedData.page.size, ...pagedData.data);
        this.studentPortfolioList = data;
        this.loading.get_student_portfolio_list--;
        this.ref.detectChanges();
      },
      (error) => {
        this.loading.get_student_portfolio_list--;
      },
    );
  }

  getStudentPortfolioList(): Observable<PagedData<SchoolGalleryNewsletterModel>> {
    return this.studentService
      .getStudentPortfolioList({
        ...PageParam.encode(this.pageParam),
        year_level_id: this.paramForm.get('year_level_id').value,
        class_id: this.paramForm.get('class_id').value,
        subject_id: this.paramForm.get('subject_id').value,
        student_id: this.paramForm.get('student_id').value || null,
      })
      .pipe(
        map((i) => {
          if (i.status) {
            return {
              data: i.data,
              page: {
                offset: i.meta.page.offset,
                size: i.meta.page.size,
                page_number: i.meta.page.page_number,
                total_elements: i.meta.page.total_elements,
              },
            };
          } else {
            this.error = i.message;
            this.toastr.danger(i.message, code.error.error);
          }
        }),
      );
  }

  onSubmitMassEdit() {
    this.loading.save = true;
    if (this.editForm.controls['activity_date'].value) {
      const date1 = new Date(this.editForm.controls['activity_date'].value).setHours(23, 59, 59, 0);
      this.editForm.get('activity_date').setValue(moment(new Date(date1))['_i']);
    }
    const data = {
      portfolio_id: this.studentsToEdit,
      data: this.editForm.value,
    };
    this.studentService.massUpdateStudentPortfolio(data).subscribe(response => {
      if (response.status) {
        this.toastr.success('success');
      } else {
        this.toastr.danger(response.message, code.error.error);
      }
      this.loading.save = false;
    }, error => {
      this.loading.save = false;
      this.toastr.danger(error);
      this.ref.detectChanges();
    });
  }
}
