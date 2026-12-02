import { Component, OnInit, ChangeDetectionStrategy, ViewChild, ChangeDetectorRef, ElementRef } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NbToastrService } from '@nebular/theme';
import { Observable, Subscription } from 'rxjs';
import { debounceTime, map } from 'rxjs/operators';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { AuthService } from '../../../../@core/api/auth.service';
import { TenantService } from '../../../../@core/api/tenant.service';
import { PagedData, PageParam } from '../../../../@core/data/page';
import { SortDirection } from '@swimlane/ngx-datatable';
import { SortableColumn, SortEvent } from '../../../../@theme/directives/sortable-column.directive';
import { code } from '../../../../@core/data/code';
import {
  PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_ADD,
  PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_EDIT,
  PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_REMOVE,
  PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_VIEW,
  PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_EXPORT_EXCEL,
  PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_SEND_EMAIL,
  PERMISSION_QUIZ_LMS_TEACHER,
} from '../../../../@core/data/permissions';
import { TranslateService } from '@ngx-translate/core';
import swal from 'sweetalert2';
import { scrollLayoutToTop } from '../../../../@core/utils/scroll-layout';

@Component({
  selector: 'skr-test-schedule-menu-list',
  templateUrl: './test-schedule-menu-list.component.html',
  styleUrls: ['./test-schedule-menu-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestScheduleMenuListComponent implements OnInit {

  @ViewChild('dataTable') dataTable: ElementRef;
  @ViewChild('testScheduleList') table: any;
  @ViewChild('modalViewTestScheduleDetail') modalDetail: any;

  pageParam = new PageParam({
    sorts: [
      { prop: 'school_name', dir: SortDirection.asc },
      { prop: 'test_batch', dir: SortDirection.asc },
      { prop: 'total_participant', dir: SortDirection.asc },
      { prop: 'announcement', dir: SortDirection.asc },
    ],
  });

  error = {
    academic_year: 'Please Select Academic Year',
    page: 'No Test Schedule and Period Found',
    tenantProduct: 'Error',
  };

  loading = {
    announcement: {},
    table: 0,
    export_excel: false,
    detail: false,
    delete: {},
  };

  subscriber = {
    announcement: null,
    table: null,
    export_excel: null,
    detail: null,
    delete: null,
  };

  permissions = {
    add: PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_ADD,
    edit: PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_EDIT,
    delete: PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_REMOVE,
    view: PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_VIEW,
    export_excel: PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_EXPORT_EXCEL,
    send_email: PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_SEND_EMAIL,
    quiz: PERMISSION_QUIZ_LMS_TEACHER,
  };

  row = null;

  rows: Array<any> = [];
  currentPage = 1;
  columns: Array<SortableColumn> = [
    { prop: 'school_name', header: 'other.menu_admission.test_schedule.list.school_location', sortable: true },
    { prop: 'test_batch', header: 'other.menu_admission.test_schedule.list.test_batch', sortable: true },
    { prop: 'total_participant', header: 'other.menu_admission.test_schedule.list.total_participant', sortable: true },
    { prop: 'announcement', header: 'other.menu_admission.test_schedule.list.announcement_date', sortable: true },
    { prop: 'actions', header: 'main.action', sortable: false },
  ];

  paramForm: FormGroup;
  form: FormGroup;

  search: FormControl = new FormControl(null);
  searchSubscription: Subscription;
  modalRef = null;

  totalItems = 0;

  subscription = {
    tenant_products: null,
    me: null,
    search: null,
  };

  tenantProducts = null;
  profile = null;

  datatableHide = false;
  constructor(
    private ref: ChangeDetectorRef,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private modal: NgbModal,
    private router: Router,
    private route: ActivatedRoute,
    public authService: AuthService,
    private tenantService: TenantService,
    private translate: TranslateService,
  ) {
  }

  ngOnInit(): void {
    this.initParamForm();
    this.filter();
    this.me();
    // Trigger the initial load so the list shows data immediately on first render.
    // Previously only filter/search changes called setPage(), leaving the table empty.
    this.setPage(null, true);
  }

  me(): void {
    if (this.subscription.me) {
      this.subscription.me.unsubscribe();
    }

    this.subscription.me =
      this
        .authService
        .check('test-schedule-menu-list')
        .subscribe(res => {
          if (res.status) {
            this.profile = res.data;
            this.getTenantProductList();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.ref.detectChanges();
        });
  }

  filter(): void {
    if (this.subscription.search) {
      this.subscription.search.unsubscribe();
    }
    this.subscription.search = this.search.valueChanges.pipe(debounceTime(1000)).subscribe((res) => {
      this.setPage(null, true);
    });
  }

  getTenantProductList(): void {
    if (this.subscription.tenant_products) {
      this.subscription.tenant_products.unsubscribe();
    }

    this.subscription.tenant_products = this.tenantService
      .getSokratesTenantProducts(this.profile.tenant_uuid)
      .subscribe(
        (res) => {
          if (res.status) {
            this.tenantProducts = res.result.data;
          } else {
            this.error = res.message;
            this.toastr.danger(this.error, code.error.error);
          }

          this.ref.detectChanges();
        },
        (err) => {
          this.error.tenantProduct = code.error.internal_server_error;
          this.toastr.danger(this.error, code.error.error);
          this.ref.detectChanges();
        },
      );
  }

  initParamForm(): void {
    this.paramForm = new FormGroup({
      academic_year: new FormControl(null),
      period_id: new FormControl(null),
      angkatan: new FormControl(null),
      school_location_id: new FormControl(null),
      school_level_id: new FormControl(null),
      year_level_id: new FormControl(null),
      pathway_id: new FormControl(null),
      batch_id: new FormControl(null),
    });
  }

  initForm(): void {
    this.form = new FormGroup({
      academic_year: new FormControl(null, Validators.required),
      school_location_id: new FormControl(null, Validators.required),
      school_location_name: new FormControl(null),
      school_level_id: new FormControl(null, Validators.required),
      school_level_name: new FormControl(null),
      batch_id: new FormControl(null, Validators.required),
      batch_name: new FormControl(null),
      announcement_datetime: new FormControl(null, Validators.required),
      announcement_time: new FormControl(null, Validators.required),
      test_equipment: new FormControl(null),
      schedule_notes: new FormControl(null),
      has_candidate: new FormControl(false),
      total_candidate: new FormControl(0),
      candidates: new FormControl([]),
      schedule_forms: new FormControl([]),
    });
  }

  getSchedules(): Observable<PagedData<any>> {
    return this.admissionService
      .scheduleList({
        ...PageParam.encode(this.pageParam),
        search: this.search.value,
        academic_year: this.paramForm.controls['academic_year'].value,
        school_level_id: this.paramForm.controls['school_level_id'].value,
        school_location_id: this.paramForm.controls['school_location_id'].value,
        batch_id: this.paramForm.controls['batch_id'].value,
      })
      .pipe(
        map((i) => {
          if (i.status) {
            this.totalItems = i.meta.page.total_elements;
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
            this.toastr.danger(i.message, code.error.error);
          }
        }),
      );
  }

  onSort(event: SortEvent) {
    if (!event) {
      return;
    }
    // set sorting
    this.pageParam.sorts = [
      { prop: event.prop, dir: event.dir === SortDirection.desc ? SortDirection.desc : SortDirection.asc },
    ];
    // get data & reset page
    this.setPage(1, true);
  }

  confirmDelete(scheduleId: number): void {
    swal
      .fire({
        title: this.translate.instant('main.confirmation'),
        text: this.translate.instant('other.menu_admission.batch.list.delete_confirmation'),
        showCloseButton: true,
        showCancelButton: true,
        cancelButtonColor: '#cc8800',
        confirmButtonColor: '#3085d6',
        icon: 'warning',
        cancelButtonText: this.translate.instant('main.cancel'),
        confirmButtonText: this.translate.instant('main.yes'),
        reverseButtons: true,
      })
      .then((result) => {
        if (result.isConfirmed) {
          this.onClickDelete(scheduleId);
        }
      });
  }

  setPage(pageNumber: number = 1, reset: boolean = false) {
    pageNumber = reset ? 1 : (pageNumber || this.currentPage || 1);
    if (reset) {
      this.datatableHide = true;
      this.loading.table = 0;
      this.pageParam.resetPage(50);
      this.rows = [];
      this.currentPage = 1;
    }

    this.currentPage = pageNumber;
    this.pageParam.page_number = pageNumber - 1;
    this.pageParam.size = 50;
    this.pageParam.offset = (pageNumber - 1) * 15;

    this.loading.table++;
    this.ref.detectChanges();

    this.getSchedules().subscribe(
      (pagedData) => {
        if (!pagedData) {
          this.loading.table--;
          this.ref.detectChanges();
          return;
        }

        // update total count
        this.pageParam.total_elements = pagedData.page.total_elements;
        this.rows = pagedData.data || [];

        this.loading.table--;

        this.datatableHide = false;

        // detect changes
        this.ref.detectChanges();

        this.scrollTableToTop();
      }, error => {
        this.datatableHide = false;
        this.loading.table--;
        // detect changes
        this.ref.detectChanges();
      },
    );
  }

  scrollTableToTop(): void {
    scrollLayoutToTop();
  }

  onChangeAcademicYear(item): void {
    this.paramForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);
    this.paramForm.controls['period_id'].setValue(item ? item.period_id : null);
    this.paramForm.controls['angkatan'].setValue(item ? item.angkatan : null);

    this.paramForm.controls['school_location_id'].setValue(null);
    this.paramForm.controls['school_level_id'].setValue(null);
    this.paramForm.controls['batch_id'].setValue(null);
  }

  onChangeSchoolLevelAndLocation(item): void {
    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);
    this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.paramForm.controls['batch_id'].setValue(null);

    if (this.paramForm.controls['academic_year'].value) {
      this.setPage(null, true);
    }
  }

  onChangeBatch(item): void {
    this.paramForm.controls['batch_id'].setValue(item ? item.batch_id : null);

    if (this.paramForm.controls['academic_year'].value && this.paramForm.controls['school_location_id'].value) {
      this.setPage(null, true);
    }
  }

  onClickDetail(value) {
    this.row = null;
    this.getDetail(value);
    this.modalRef = this.modal.open(this.modalDetail, {
      size: 'xl',
    });
  }

  getDetail(value): void {
    if (this.subscriber.detail) {
      this.subscriber.detail.unsubscribe();
    }

    this.loading.detail = true;
    this.subscriber.detail = this.admissionService.scheduleDetail(value).subscribe(
      (res) => {
        if (res.status) {
          this.row = res.data;
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.detail = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.detail = false;
        this.ref.detectChanges();
      },
    );
  }

  patchValue(data: any): void {
    this.form.patchValue({
      academic_year: data.academic_year,
      academic_year_label: data.academic_year,
      school_location_id: data.school_location_id,
      school_location_name: data.school_location_name,
      school_level_id: data.school_level_id,
      school_level_name: data.school_level_name,
      school_level_name_label: data.school_level_name,
      batch_id: data.batch_id,
      batch_name: data.batch_name,
      batch_name_label: data.batch_name,
      announcement_datetime: data.announcement_datetime,
      announcement_time: data.announcement_time,
      test_equipment: data.test_equipment,
      schedule_notes: data.schedule_notes,
      has_candidate: data.has_candidate,
      schedule_forms: data.schedules,
      candidates: data.candidates,
    });
  }

  onClickEdit(value): void {
    if (this.subscriber.announcement) {
      this.subscriber.announcement.unsubscribe();
    }
    this.loading.announcement[value] = true;
    this.subscriber.announcement = this.admissionService.scheduleValidateAnnouncement(value).subscribe(
      (res) => {
        if (res.status) {
          if (res.data) {
            this.router.navigate([`./${value}/edit`], { relativeTo: this.route });
          } else {
            swal.fire({
              text: 'This data is being used in another transaction!',
              title: 'Sorry',
              icon: 'error',
              confirmButtonColor: '#3085d6',
              confirmButtonText: 'OK',
            });
          }
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.announcement[value] = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.loading.announcement[value] = false;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      },
    );
  }

  onClickDelete(value): void {
    if (this.subscriber.delete) {
      this.subscriber.delete.unsubscribe();
    }

    this.loading.delete[value] = true;
    this.subscriber.delete = this.admissionService.scheduleDelete(value).subscribe(
      (res) => {
        if (res.status) {
          const index = this.rows.findIndex((i) => i.schedule_id === value);
          if (index !== -1) {
            this.rows.splice(index, 1);
            this.toastr.success(code.success.data_deleted, code.success.success);
          }
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.delete[value] = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.delete[value] = false;
        this.ref.detectChanges();
      },
    );
  }

  onCloseViewDetail() {
    this.modalRef.close();
  }

  onExportExcel(): void {}

  async onClickMonitorQuiz(quizId) {
    const lmsTeacherProduct = this.tenantProducts.find((product: any) => product.code === 'lms_admission');
    const token = await this.authService.getToken().toPromise();

    const url = `${lmsTeacherProduct.url}/auth/login?token=${token}&source=auth&redirect_to=pages/quiz/${quizId}/monitoring`;
    // const url = `http://localhost:50514/auth/login?token=${token}&source=auth`;
    window.open(url, '_blank');
  }
}
