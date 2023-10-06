import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {FormControl, FormGroup} from '@angular/forms';
import {Observable, Subscription} from 'rxjs';
import {ClassModel} from '../../../../@core/data/classes';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {AcademicService} from '../../../../@core/api/academic.service';
import {map} from 'rxjs/operators';
import 'rxjs/add/operator/debounceTime';
import {code} from '../../../../@core/data/code';
import {saveAs} from 'file-saver';
import {AuthService} from '../../../../@core/api/auth.service';
import {
  PERMISSION_CLASS_ALLOCATION_ADD,
  PERMISSION_CLASS_ALLOCATION_DELETE,
  PERMISSION_CLASS_ALLOCATION_EDIT,
  PERMISSION_CLASS_ALLOCATION_MIGRATE,
  PERMISSION_CLASS_ALLOCATION_VIEW,
} from '../../../../@core/data/permissions';
import {LocalStorageService} from '../../../../@core/utils/local-storage.service';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'skr-class-allocation-list',
  templateUrl: './class-allocation-list.component.html',
  styleUrls: ['./class-allocation-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClassAllocationListComponent implements OnInit, OnDestroy {

  @ViewChild('tableClassList') table: any;
  @ViewChild('modalView') modalView: any;


  pageParam = new PageParam({
    sorts: [{prop: 'order_number', dir: SortDirection.asc}],
  });

  subscription = {
    export_excel: null,
    view: null,
    table: null,
    delete: null,
  };

  loading = {
    table: 0,
    export_excel: false,
    view: {},
    delete: {},
  };

  classData = {
    academic_year: '',
    period_name: '',
    school_level_name: '',
    year_level_name: '',
    staff_name: '',
    class_name: '',
    allocated_students: '',
  };

  permission = {
    add: PERMISSION_CLASS_ALLOCATION_ADD,
    edit: PERMISSION_CLASS_ALLOCATION_EDIT,
    view: PERMISSION_CLASS_ALLOCATION_VIEW,
    delete: PERMISSION_CLASS_ALLOCATION_DELETE,
    migrate: PERMISSION_CLASS_ALLOCATION_MIGRATE,
  };

  sortType = SortType;
  rows: ClassModel[];
  cache = {};

  paramForm: FormGroup;

  search: FormControl = new FormControl(null);
  searchSubscription: Subscription;
  error = null;
  modalRef = null;

  constructor(
    private academicService: AcademicService,
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private localStorageService: LocalStorageService,
    private modal: NgbModal,
    public authService: AuthService,
  ) {

  }

  ngOnInit(): void {
    this.onClearLocalStorage();
    this.initParamForm();
    this.searchSubscription = this.search.valueChanges
      .debounceTime(1000)
      .subscribe(res => {
        this.setPage(null, true);
      });
  }

  ngOnDestroy(): void {
    this.searchSubscription.unsubscribe();
  }

  onClearLocalStorage(): void {
    this.localStorageService.removeItem('client.select_academic_year');
    this.localStorageService.removeItem('client.select_school_level_and_location_filtered');
  }

  initParamForm(): void {
    this.paramForm = new FormGroup({
      'academic_year': new FormControl(null),
      'period_id': new FormControl(null),
      'angkatan': new FormControl(null),
      'school_location_id': new FormControl(null),
      'school_level_id': new FormControl(null),
      'year_level_id': new FormControl(null),
      'pathway_id': new FormControl(null),
      'class_id': new FormControl(null),
    });
  }

  onSearch(): void {

  }

  setPageSort($event) {
    if (!$event) {
      return;
    }
    // set sorting
    this.pageParam.sorts = $event.sorts;
    // get data & reset page
    this.setPage(null, true);
  }


  setPage(pageInfo: PageInfo = null, reset: boolean = false) {

    if (reset) {
      // reset Page
      pageInfo = this.pageParam.resetPage(this.table.pageSize);
      this.rows = [];
      this.cache = [];
    }

    // current page number is determined by last call to setPage
    this.pageParam.fromPageInfo(pageInfo);

    // don't load same data twice
    if (this.cache[this.pageParam.page_number]) {
      return;
    }
    this.cache[this.pageParam.page_number] = true;

    // counter of pages loading
    this.loading.table++;
    this.ref.detectChanges();

    if (this.subscription.table) {
      this.subscription.table.unsubscribe();
    }

    this.subscription.table =
      this
        .getFilteredClasses()
        .subscribe(pagedData => {

          if (!pagedData) {
            this.loading.table = 0;
            this.ref.detectChanges();
            return;
          }

          // update total count
          this.pageParam.total_elements = pagedData.page.total_elements;

          if (!this.rows || this.rows.length === 0) {
            // length should be total count
            this.rows = new Array<any>(pagedData.page.total_elements || 0);
          }

          // calc starting index
          const start = pagedData.page.offset - pagedData.page.size;
          // add new items in correct position
          const rows = [...this.rows];
          // Insert new rows into correct position
          rows.splice(start, pagedData.page.size, ...pagedData.data);
          // Set rows to our new rows for display
          this.rows = rows;

          this.loading.table = 0;

          // detect changes
          this.ref.detectChanges();
        }, error => {

          this.loading.table = 0;
          this.ref.detectChanges();
        });
  }

  getFilteredClasses(): Observable<PagedData<ClassModel>> {
    return this.academicService.getFilteredClassesPaged({
      ...PageParam.encode(this.pageParam),
      ...this.paramForm.value,
      search: this.search.value,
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
          } else {

            this.error = i.message;
            this.toastr.danger(i.message, code.error.error);
          }
        }),
      );
  }

  getClassAllocationDetail(index): void {
    if (this.subscription.view) {
      this.subscription.view.unsubscribe();
    }
    this.loading.view[index] = true;
    this.subscription.view =
      this
        .academicService
        .getClassAllocationDetail(this.rows[index].class_id)
        .subscribe(res => {
          if (res.status) {
            this.classData.academic_year = res.data.academic_year;
            this.classData.period_name = res.data.period_name;
            this.classData.school_level_name = res.data.school_level_name;
            this.classData.year_level_name = res.data.year_level_name;
            this.classData.staff_name = res.data.staff_name;
            this.classData.class_name = res.data.class_name;
            this.classData.allocated_students = res.data.allocated_students;
          } else {
            this.error = res.message;
            this.toastr.danger(this.error, code.error.error);
          }
          this.loading.view[index] = false;
          this.ref.detectChanges();
        }, err => {
          this.loading.view[index] = false;
          this.error = code.error.internal_server_error;
          this.toastr.danger(this.error, code.error.error);
          this.ref.detectChanges();
        });
  }

  toggleExpandRow(row) {
    this.table.rowDetail.toggleExpandRow(row);
  }

  onDetailToggle(event) {
  }

  onClickView(index): void {
    this.getClassAllocationDetail(index);
    this.modalRef = this.modal.open(this.modalView, {
      backdrop: 'static',
      centered: true,
    });
  }

  onClickEdit(id): void {
    this.router.navigate([`../${id}/edit`], {relativeTo: this.route});
  }

  onExportExcel(): void {
    if (this.subscription.export_excel && !this.subscription.export_excel.closed) {
      return;
    }

    this.loading.export_excel = true;
    this.subscription.export_excel = this.academicService.classAllocationExportExcel(
      {
        filter: JSON.stringify(this.paramForm.value),
        search: this.search.value,
        ...PageParam.encode(this.pageParam),
      })
      .subscribe(res => {
        saveAs(res, 'Classes.xlsx');
        this.loading.export_excel = false;
        this.ref.markForCheck();
      }, error => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.export_excel = false;
        this.ref.markForCheck();
      });
  }

  onMigrateClass(): void {
    this.router.navigate(['../migrate'], {relativeTo: this.route});
  }

  onClickDelete(id) {
    if (this.subscription.delete) {
      this.subscription.delete.unsubscribe();
    }
    this.loading.delete[id] = true;
    this.subscription.delete =
      this
        .academicService
        .deleteClass(id)
        .subscribe(res => {
          if (res.status) {
            this.toastr.success('Delete data succeed', code.success.success);
            this.setPage(null, true);
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.delete[id] = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.delete[id] = false;
          this.ref.detectChanges();
        });
  }

  onChangeAcademicYear(item): void {
    this.paramForm.controls['academic_year'].markAsTouched();
    this.paramForm.controls['academic_year'].setValue(item ? item.academic_year : null);

    this.paramForm.controls['period_id'].markAsTouched();
    this.paramForm.controls['period_id'].setValue(item ? item.period_id : null);

    this.paramForm.controls['angkatan'].markAsTouched();
    this.paramForm.controls['angkatan'].setValue(item ? item.angkatan : null);

    this.paramForm.controls['school_location_id'].setValue(null);
    this.paramForm.controls['school_level_id'].setValue(null);
    this.paramForm.controls['pathway_id'].setValue(null);
    this.paramForm.controls['year_level_id'].setValue(null);

    this.setPage(null, true);
  }

  onChangeSchoolLevelAndLocation(item): void {
    this.paramForm.controls['school_location_id'].markAsTouched();
    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.paramForm.controls['school_level_id'].markAsTouched();
    this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.paramForm.controls['pathway_id'].setValue(null);
    this.paramForm.controls['year_level_id'].setValue(null);

    this.setPage(null, true);
  }

  onChangeYearLevel(item): void {
    this.paramForm.controls['year_level_id'].markAsTouched();
    this.paramForm.controls['year_level_id'].setValue(item ? item.year_level_id : null);

    this.paramForm.controls['pathway_id'].markAsTouched();
    this.paramForm.controls['pathway_id'].setValue(item ? item.pathway_id : null);

    this.setPage(null, true);
    this.ref.detectChanges();
  }

  onChangeClass(item): void {
    this.paramForm.controls['class_id'].markAsTouched();
    this.paramForm.controls['class_id'].setValue(item ? item.class_id : null);

    this.setPage(null, true);
    this.ref.detectChanges();
  }
}
