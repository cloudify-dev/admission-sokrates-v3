import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbContextMenuDirective, NbMenuService, NbToastrService} from '@nebular/theme';
import {PageInfo, PageParam} from '../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {StudentDataService} from '../../../../@core/api/student-data.service';
import {map} from 'rxjs/internal/operators';
import {Student} from '../../../../@core/data/student';
import 'rxjs/add/operator/debounceTime';
import {code} from '../../../../@core/data/code';
import {AuthService} from '../../../../@core/api/auth.service';
import {
  PERMISSION_STUDENT_ADD,
  PERMISSION_STUDENT_BLOCK,
  PERMISSION_STUDENT_EDIT,
  PERMISSION_STUDENT_LIST_VIEW,
} from '../../../../@core/data/permissions';
import {environment} from '../../../../../environments/environment';
import {filter} from 'rxjs/operators';
import {saveAs} from 'file-saver';

@Component({
  selector: 'skr-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentListComponent implements OnInit, OnDestroy {

  @ViewChild('tableStudentList') tableStudent: any;
  @ViewChild('uploadStudentModal') private content;
  @ViewChild(NbContextMenuDirective) contextMenu: NbContextMenuDirective;

  error: string;
  pageParam = new PageParam({
    sorts: [{prop: 'student_name', dir: SortDirection.asc}],
  });

  sortType = SortType;
  cache = {};
  paramForm: FormGroup;

  search: FormControl = new FormControl(null);

  loading = {
    init: true,
    students: false,
    table: 0,
    active: {},
    block: false,
    export_excel: false,
  };

  subscription = {
    search: null,
    students: null,
    upload: null,
    export_excel: null,
  };

  students = [];
  selected = [];

  permission = {
    view: PERMISSION_STUDENT_LIST_VIEW,
    add: PERMISSION_STUDENT_ADD,
    edit: PERMISSION_STUDENT_EDIT,
    block: PERMISSION_STUDENT_BLOCK,
  };

  uploadItems = [
    {title: 'New Student Data'},
    {title: 'Edit Student Data'},
  ];

  exportItems = [
    {title: 'Simple Student Profile'},
    {title: 'Complete Student Profile'},
  ];

  constructor(
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private studentDataService: StudentDataService,
    private nbMenuService: NbMenuService,
    public authService: AuthService,
  ) {
  }

  ngOnInit(): void {
    this.initParamForm();
    this.initUploadContextMenu();
    this.initExportContextMenu();
    this.subscription.search = this.search.valueChanges
      .debounceTime(1000)
      .subscribe(() => {
        this.setPage(null, true);
      });
  }

  ngOnDestroy() {
    if (this.subscription.search) {
      this.subscription.search.unsubscribe();
    }

    if (this.subscription.students) {
      this.subscription.students.unsubscribe();
    }
  }

  initExportContextMenu(): void {
    this.nbMenuService.onItemClick()
      .pipe(
        filter(({ tag }) => tag === 'export-student-data'),
        map(({ item: { title } }) => title),
      )
      .subscribe(res => {
        if (res === 'Simple Student Profile') {
          this.onExportExcel('simple');
        } else {
          this.onExportExcel('complete');
        }
      });
  }

  initUploadContextMenu(): void {
    this.nbMenuService.onItemClick()
      .pipe(
        filter(({ tag }) => tag === 'upload-student-data'),
        map(({ item: { title } }) => title),
      )
      .subscribe(res => {
        if (res === 'New Student Data') {
          this.onUploadStudent('new');
        } else {
          this.onUploadStudent('edit');
        }
      });
  }

  initParamForm(): void {
    this.paramForm = new FormGroup({
      'academic_year': new FormControl(null),
      'period_id': new FormControl(null),
      'period_name': new FormControl(null),
      'angkatan': new FormControl(null),
      'school_location_id': new FormControl(null),
      'school_location_name': new FormControl(null),
      'school_level_id': new FormControl(null),
      'school_level_name': new FormControl(null),
      'year_level_id': new FormControl(null),
      'year_level_name': new FormControl(null),
      'pathway_id': new FormControl(null),
      'pathway_name': new FormControl(null),
      'class_id': new FormControl(null),
      'class_name': new FormControl(null),
      'status': new FormControl(null),
    });
  }

  onSelect({selected}) {
    this.selected.splice(0, this.selected.length);
    this.selected.push(...selected);
  }

  displayCheck(row) {
    return null;
  }


  setPageSort($event) {
    if (!$event) {
      return;
    }
    this.pageParam.sorts = $event.sorts;
    this.setPage(null, true);
  }

  setPage(pageInfo: PageInfo = null, reset: boolean = false) {

    if (reset) {
      pageInfo = this.pageParam.resetPage(this.tableStudent.pageSize);
      this.students = [];
      this.cache = {};
    }

    this.pageParam.fromPageInfo(pageInfo);

    // don't load same data twice
    if (this.cache[this.pageParam.page_number]) {
      return;
    }
    this.cache[this.pageParam.page_number] = true;

    this.loading.students = true;
    this.ref.detectChanges();

    // get student data
    this
      .getStudents()
      .subscribe(pagedData => {

        if (!pagedData) {
          this.loading.students = false;
          this.ref.detectChanges();
          return;
        }

        // update total count
        this.pageParam.total_elements = pagedData.page.total_elements;

        // create array to store data if missing
        if (!this.students || this.students.length === 0) {
          // length should be total count
          this.students = new Array<Student>(pagedData.page.total_elements || 0);
        }

        // calc starting index
        const start = pagedData.page.offset - pagedData.page.size;

        // add new items in correct position
        const students = [...this.students];
        // Insert new rows into correct position
        students.splice(start, pagedData.page.size, ...pagedData.data);
        // Set rows to our new rows for display
        this.students = students;

        this.loading.students = false;

        // detect changes
        this.ref.detectChanges();
      }, error => {

        this.loading.students = false;
        // detect changes
        this.ref.detectChanges();
      });
  }

  getStudents() {
    return this.studentDataService.getStudentList({
      ...PageParam.encode(this.pageParam),
      search: this.search.value,
      academic_year: this.paramForm.value.academic_year || null,
      period_id: this.paramForm.value.period_id || null,
      angkatan: this.paramForm.value.angkatan || null,
      school_location_id: this.paramForm.value.school_location_id || null,
      school_level_id: this.paramForm.value.school_level_id || null,
      year_level_id: this.paramForm.value.year_level_id || null,
      pathway_id: this.paramForm.value.pathway_id || null,
      class_id: this.paramForm.value.class_id || null,
      status: this.paramForm.value.status || null,
    })
      .pipe(
        map(i => {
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
          }
        }),
      );
  }

  onBlockStudent(idx) {
    const studentIdx = this.students.findIndex(i => {
      return i.student_id === idx;
    });

    if (studentIdx < 0) {
      return;
    }

    this.studentDataService
      .blockOrUnblockStudents([{
        student_id: this.students[studentIdx].student_id,
        unpaid_school_fee: this.students[studentIdx].unpaid_school_fee,
        active_status: this.students[studentIdx].active_status,
        active: this.students[studentIdx].active,
      }])
      .subscribe(response => {
        if (response.status) {
          this.students[studentIdx].unpaid_school_fee = this.students[studentIdx].unpaid_school_fee !== true;
          const activeStatus = this.students[studentIdx].active_status;
          this.students[studentIdx].active_status = this.students[studentIdx].active_status !== 'BLOCKED' ? 'BLOCKED' : activeStatus;

          this.toastr.success('Successfully block/unblock student ', 'Success');
        } else {
          this.error = response.message;
          this.toastr.danger(response.message);
        }
        this.ref.detectChanges();
      }, error => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error);
      });
  }

  onBlockStudentData($event) {
    if ($event) {
      const students = this.selected
        .filter(student => student)
        .map(student => {
          return {
            student_id: student.student_id,
            unpaid_school_fee: student.unpaid_school_fee,
            active_status: student.active_status,
            active: student.active,
          };
        });

      this.studentDataService.blockOrUnblockStudents(students)
        .subscribe(response => {
          if (response.status) {
            this.toastr.success('Successfully block/unblock student ', 'Success');
          } else {

            this.error = response.message;
            this.toastr.danger(response.message);
          }

          this.setPage(null, true);
          this.selected = [];
        }, error => {
          this.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error);
        });
    }
  }

  onDetailToggle(event) {
  }

  toggleExpandRow(row) {
    this.tableStudent.rowDetail.toggleExpandRow(row);
  }

  onChangeStatus(item) {
    this.paramForm.controls['status'].markAsTouched();
    this.paramForm.controls['status'].setValue(item);

    this.setPage(null, true);
  }

  onProfileStudent(item: any) {
    this.router.navigate([`../${item}/profile`], {relativeTo: this.route});
  }

  onChangeAcademicYear(item): void {
    this.paramForm.controls['academic_year'].markAsTouched();
    this.paramForm.controls['academic_year'].setValue(item ? item.academic_year : null);

    this.paramForm.controls['period_id'].markAsTouched();
    this.paramForm.controls['period_id'].setValue(item ? item.period_id : null);

    this.paramForm.controls['period_name'].setValue(item ? item.period_name : null),

    this.paramForm.controls['angkatan'].markAsTouched();
    this.paramForm.controls['angkatan'].setValue(item ? item.angkatan : null);

    this.paramForm.controls['school_location_id'].setValue(null);
    this.paramForm.controls['school_location_name'].setValue(null);
    this.paramForm.controls['school_level_id'].setValue(null);
    this.paramForm.controls['school_level_name'].setValue(null);
    this.paramForm.controls['year_level_id'].setValue(null);
    this.paramForm.controls['year_level_name'].setValue(null);
    this.paramForm.controls['pathway_id'].setValue(null);
    this.paramForm.controls['pathway_name'].setValue(null);
    this.paramForm.controls['class_id'].setValue(null);
    this.paramForm.controls['class_name'].setValue(null);

    this.setPage(null, true);
  }

  onChangeSchoolLevelAndLocation(item): void {
    this.paramForm.controls['school_location_id'].markAsTouched();
    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.paramForm.controls['school_location_name'].setValue(item ? item.school_location_name : null);

    this.paramForm.controls['school_level_id'].markAsTouched();
    this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.paramForm.controls['school_level_name'].setValue(item ? item.school_level_name : null);

    this.paramForm.controls['year_level_id'].setValue(null);
    this.paramForm.controls['year_level_name'].setValue(null);
    this.paramForm.controls['pathway_id'].setValue(null);
    this.paramForm.controls['pathway_name'].setValue(null);
    this.paramForm.controls['class_id'].setValue(null);
    this.paramForm.controls['class_name'].setValue(null);

    this.setPage(null, true);
  }

  onChangeYearLevel(item): void {
    this.paramForm.controls['year_level_id'].markAsTouched();
    this.paramForm.controls['year_level_id'].setValue(item ? item.year_level_id : null);

    this.paramForm.controls['year_level_name'].setValue(item ? item.year_level_name : null);

    this.paramForm.controls['pathway_id'].markAsTouched();
    this.paramForm.controls['pathway_id'].setValue(item ? item.pathway_id : null);

    this.paramForm.controls['pathway_name'].setValue(item ? item.pathway_name : null);

    this.paramForm.controls['class_id'].setValue(null);
    this.paramForm.controls['class_name'].setValue(null);

    this.setPage(null, true);
  }

  onChangeClass(item): void {
    this.paramForm.controls['class_id'].markAsTouched();
    this.paramForm.controls['class_id'].setValue(item ? item.class_id : null);

    this.paramForm.controls['class_name'].setValue(item ? item.class_name : null);

    this.setPage(null, true);
  }

  onExportExcel(tag: string): void {
    if (this.subscription.export_excel && !this.subscription.export_excel.closed) {
      return;
    }

    this.contextMenu.hide();
    this.loading.export_excel = true;

    if (tag === 'complete') {
      this.subscription.export_excel =
        this
          .studentDataService
          .studentCompleteExportExcel({
            ...PageParam.encode(this.pageParam),
            ...this.paramForm.value,
          })
          .subscribe(res => {
            saveAs(res, 'Students.xlsx');
            this.loading.export_excel = false;
            this.ref.markForCheck();
          }, err => {
            this.toastr.danger(code.error.internal_server_error, code.error.error);
            this.loading.export_excel = false;
            this.ref.markForCheck();
          });
      return;
    }

    this.subscription.export_excel =
      this
        .studentDataService
        .studentSimpleExportExcel({
          ...PageParam.encode(this.pageParam),
          ...this.paramForm.value,
        })
        .subscribe(res => {
          saveAs(res, 'Students.xlsx');
          this.loading.export_excel = false;
          this.ref.markForCheck();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.export_excel = false;
          this.ref.markForCheck();
        });
  }

  onUploadStudent(tag: string) {
    if (this.subscription.upload) {
      this.subscription.upload.unsubscribe();
    }

    this.contextMenu.hide();
    this.subscription.upload =
      this
        .authService
        .getToken()
        .subscribe(res => {

          const data = {
            token: res,
            back_url: window.location.href,
            academic_year: this.paramForm.value.academic_year,
            period_id: this.paramForm.value.period_id,
            school_location_id: this.paramForm.value.school_location_id,
          };


          if (this.paramForm.value.school_level_id) {
            data['school_level_id'] = this.paramForm.value.school_level_id;
          }
          if (this.paramForm.value.year_level_id) {
            data['year_level_id'] = this.paramForm.value.year_level_id;
          }
          if (this.paramForm.value.pathway_id) {
            data['pathway_id'] = this.paramForm.value.pathway_id;
          }
          if (this.paramForm.value.class_id) {
            data['class_id'] = this.paramForm.value.class_id;
          }

          const searchParams = new URLSearchParams(data);

          window
            .open(`${environment.spreadsheets.url}/student-${tag}.html?${searchParams.toString()}`, '_self');
        });

  }
}
