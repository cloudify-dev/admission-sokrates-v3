import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectionStrategy,
  ViewChild,
  ChangeDetectorRef,
  ElementRef,
} from '@angular/core';
import { FormArray, FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NbToastrService } from '@nebular/theme';
import { Observable, Subscription } from 'rxjs';
import { map } from 'rxjs/operators';
import * as moment from 'moment';
import { AuthService } from '../../../../@core/api/auth.service';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { PagedData, PageParam } from '../../../../@core/data/page';
import { SortDirection } from '@swimlane/ngx-datatable';
import { SortableColumn, SortEvent } from '../../../../@theme/directives/sortable-column.directive';
import { AdmissionBatchModel } from '../../../../@core/data/admission-batch';
import { code } from '../../../../@core/data/code';
import {
  PERMISSION_ADMISSION_BATCH_ADD,
  PERMISSION_ADMISSION_BATCH_EDIT,
  PERMISSION_ADMISSION_BATCH_REMOVE,
  PERMISSION_ADMISSION_BATCH_VIEW,
} from '../../../../@core/data/permissions';
import { SplitAction } from '../../../../@core/components/split-button/split-button.model';
import { TranslateService } from '@ngx-translate/core';
import Swal from 'sweetalert2';
import { scrollLayoutToTop } from '../../../../@core/utils/scroll-layout';

@Component({
  selector: 'skr-batch-list',
  templateUrl: './batch-list.component.html',
  styleUrls: ['./batch-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BatchListComponent implements OnInit, OnDestroy {
  @ViewChild('modalViewBatchDetail') modalViewBatchDetail: any;
  @ViewChild('dataTable') dataTable: ElementRef;

  pageParam = new PageParam({
    sorts: [
      { prop: 'school_location_name', dir: SortDirection.asc },
      { prop: 'batch_name', dir: SortDirection.asc },
      { prop: 'start_datetime', dir: SortDirection.asc },
      { prop: 'end_datetime', dir: SortDirection.asc },
    ],
  });

  loading = {
    view: false,
    delete: {},
    page: 0,
    buttonStatus: {},
    buttonEdit: {},
    checkParticipant: {},
  };

  subscription = {
    list: null,
    delete: null,
    check: null,
    language: null,
  };

  permissions = {
    add: PERMISSION_ADMISSION_BATCH_ADD,
    edit: PERMISSION_ADMISSION_BATCH_EDIT,
    delete: PERMISSION_ADMISSION_BATCH_REMOVE,
    view: PERMISSION_ADMISSION_BATCH_VIEW,
  };

  error = null;
  rows: Array<any> = [];
  currentPage = 1;
  columns: Array<SortableColumn> = [
    { prop: 'school_location_name', header: 'other.menu_admission.batch.list.school_name', sortable: true },
    { prop: 'batch_name', header: 'other.menu_admission.batch.list.registration_batch', sortable: true },
    { prop: 'start_datetime', header: 'other.menu_admission.batch.list.start_date', sortable: true },
    { prop: 'end_datetime', header: 'other.menu_admission.batch.list.end_date', sortable: true },
    { prop: 'candidate_registered', header: 'other.menu_admission.batch.list.candidate_registered', sortable: true },
    { prop: 'max_register', header: 'other.menu_admission.batch.list.max_register', sortable: true },
    { prop: 'candidate_accepted', header: 'other.menu_admission.batch.list.candidate_accepted', sortable: true },
    { prop: 'max_accepted', header: 'other.menu_admission.batch.list.max_accepted', sortable: true },
    { prop: 'actions', header: 'other.menu_admission.batch.list.action', sortable: false },
  ];
  search: FormControl = new FormControl(null);
  searchSubscription: Subscription;
  paramForm: FormGroup;
  batchForm: FormGroup;
  modalRef;
  participants: Array<any>;
  batchDetail: any;

  datatableHide = false;

  /** Dropdown actions for the "Add Data" split button. Rebuilt on language change. */
  addActions: SplitAction[] = [];
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public auth: AuthService,
    private modal: NgbModal,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private translate: TranslateService,
  ) {
  }

  ngOnInit(): void {
    this.buildAddActions();
    this.subscription.language = this.translate.onLangChange.subscribe(() => {
      this.buildAddActions();
      this.ref.markForCheck();
    });
    this.initParamForm();
    this.initBatchForm();

    // Load the batch list immediately on init so the table shows data
    // without requiring the user to touch a filter first.
    this.setPage(1, true);
  }

  ngOnDestroy(): void {
    Object.values(this.subscription).forEach(sub => sub && sub.unsubscribe());
  }

  private buildAddActions(): void {
    this.addActions = [
      {
        id: 'add',
        label: this.translate.instant('other.menu_admission.batch.list.add_data'),
        icon: 'file-add-outline',
      },
      {
        id: 'add-bulk',
        label: this.translate.instant('other.menu_admission.batch.bulk_add.entry_button'),
        icon: 'copy-outline',
      },
    ];
  }

  onAddActionSelect(action: SplitAction): void {
    if (action.id === 'add') {
      this.router.navigate(['./add'], { relativeTo: this.route });
    } else if (action.id === 'add-bulk') {
      this.router.navigate(['./add-bulk'], { relativeTo: this.route });
    }
  }

  getBatches(): Observable<PagedData<AdmissionBatchModel>> {
    return this.admissionService
      .batchList({
        ...PageParam.encode(this.pageParam),
        search: this.search.value,
        academic_year: this.paramForm.value.academic_year_val || null,
        school_level_id: this.paramForm.value.school_level_id || null,
        school_location_id: this.paramForm.value.school_location_id || null,
        participant_category: this.paramForm.value.participant_category || null,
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

  participantCategories = [
    { value: 'Internal', label: 'Internal' },
    { value: 'External', label: 'External' },
  ];

  initParamForm(): void {
    this.paramForm = new FormGroup({
      academic_year_val: new FormControl(null),
      school_location_id: new FormControl(null),
      school_level_id: new FormControl(null),
      participant_category: new FormControl(null),
    });
  }

  initBatchForm() {
    this.batchForm = new FormGroup({
      batch_id: new FormControl(null),
      academic_year: new FormControl(null),
      school_location_id: new FormControl(null),
      school_location_name: new FormControl(null),
      batch_name: new FormControl(null),
      start_datetime: new FormControl(null),
      end_datetime: new FormControl(null),
      start_time: new FormControl(null),
      end_time: new FormControl(null),
      participant_category: new FormControl(null),
      batch_notes: new FormControl(null),
      form_code: new FormControl(null),
      registration_payment_date: new FormControl(null),
      registration_payment_amount: new FormControl(null),
      payment_first: new FormControl(false),
      final_payments: new FormControl([]),
      is_online: new FormControl(false),
      is_offline: new FormControl(false),
      has_required_files: new FormControl(null),
      criteria: new FormArray([]),
      registration_steps: new FormArray([]),
      max_register: new FormControl(null),
      max_accepted: new FormControl(null),
    });
  }

  onClickEdit(value) {
    this.router.navigate([`./${value}/edit`], { relativeTo: this.route });
  }

  onClickDelete(value): void {
    if (this.subscription.check) {
      this.subscription.check.unsubscribe();
    }
    this.loading.delete[value] = true;
    this.participants = null;
    this.subscription.check = this.admissionService.checkParticipant(value).subscribe((response) => {
      if (response.status) {
        this.participants = response.data;
        if (this.participants.length !== 0) {
          this.onShowSweetAlertParticipant();
        } else {
          this.deleteBatch(value);
        }
        this.loading.delete[value] = false;
      } else {
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.delete[value] = false;
      }
    });
  }

  deleteBatch(value): void {
    if (this.subscription.delete) {
      this.subscription.delete.unsubscribe();
    }
    this.loading.delete[value] = true;
    this.subscription.delete = this.admissionService.batchDelete(value).subscribe(
      (res) => {
        if (res.status) {
          const batchIdx = this.rows.findIndex((i) => {
            return i.batch_id === value;
          });

          if (batchIdx !== -1) {
            this.rows.splice(batchIdx, 1);
          }
          this.toastr.success(code.success.data_deleted, code.success.success);
        } else {
          this.error = res.message;
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.delete[value] = false;
      },
      (error) => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.delete[value] = false;
      },
    );
  }

  onClickBatchDetail(value): void {
    this.batchForm.reset();
    this.onGetRegistrationStep().clear();
    this.modalRef = this.modal.open(this.modalViewBatchDetail, {
      size: 'xl',
    });
    this.onGetBatchDetail(value);
  }

  onCloseBatchDetail(): void {
    this.batchForm.reset();
    this.onGetRegistrationStep().clear();
  }

  onGetBatchDetail(batchId: number): void {
    this.loading.view = true;
    this.admissionService.batchDetail(batchId).subscribe(
      (response) => {
        if (response.status) {
          this.batchDetail = response.data;

          // if (this.batchDetail.max_register !== 'Unlimited') {
          this.batchDetail.max_register = this.batchDetail.max_register + ' Orang';
          // }

          // if (this.batchDetail.max_accepted !== 'Unlimited') {
          this.batchDetail.max_accepted = this.batchDetail.max_accepted + ' Orang';
          // }

          this.batchForm.patchValue({
            batch_id: this.batchDetail.batch_id,
            academic_year: this.batchDetail.academic_year,
            school_location_id: this.batchDetail.school_location_id,
            school_location_name: this.batchDetail.school_location_name,
            batch_name: this.batchDetail.batch_name,
            participant_category: this.batchDetail.participant_category,
            batch_notes: this.batchDetail.batch_notes,
            start_datetime: moment(this.batchDetail.start_datetime).format('D MMMM YYYY'),
            end_datetime: moment(this.batchDetail.end_datetime).format('D MMMM YYYY'),
            start_time: moment(this.batchDetail.start_datetime).format('HH:mm'),
            end_time: moment(this.batchDetail.end_datetime).format('HH:mm'),
            form_code: this.batchDetail.form_code,
            registration_payment_date: this.batchDetail.registration_payment_date,
            registration_payment_amount: this.batchDetail.registration_payment_amount,
            payment_first: this.batchDetail.payment_first,
            final_payments: this.batchDetail.final_payments,
            is_online: this.batchDetail.is_online,
            is_offline: this.batchDetail.is_offline,
            has_required_files: this.batchDetail.has_required_files,
            max_register: this.batchDetail.max_register,
            max_accepted: this.batchDetail.max_accepted,
          });

          const steps = this.batchDetail.registration_steps;

          for (let i = 0; i < steps.length; i++) {
            for (let j = 0; j < steps.length; j++) {
              if (steps[j].step_order > steps[i].step_order) {
                const temp = steps[i];
                steps[i] = steps[j];
                steps[j] = temp;
              }
            }
          }

          steps.forEach((step) => {
            this.onPushStep(step);
          });

          if (this.batchForm.value.registration_payment_date) {
            this.batchForm.controls['registration_payment_date'].patchValue(
              moment(this.batchDetail.registration_payment_date).format('D MMMM YYYY'),
            );
          }

          if (!this.batchForm.value.is_online) {
            this.batchForm.controls['is_online'].patchValue(false);
          }

          if (!this.batchForm.value.is_offline) {
            this.batchForm.controls['is_offline'].patchValue(false);
          }

          if (this.batchForm.value.batch_notes) {
            this.batchForm.controls['batch_notes'].patchValue(
              this.batchForm.controls['batch_notes'].value.replace('<p>', ''),
            );
            this.batchForm.controls['batch_notes'].patchValue(
              this.batchForm.controls['batch_notes'].value.replace('</p>', ''),
            );
          }
        } else {
          this.error = response.message;
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading.view = false;
        this.ref.detectChanges();
      },
      (error) => {
        this.loading.view = false;
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      },
    );
  }

  onChangeAcademicYear(item) {
    this.paramForm.controls['academic_year_val'].markAsTouched();
    this.paramForm.controls['academic_year_val'].setValue(item ? item.academic_year_val : null);

    this.paramForm.controls['school_level_id'].setValue(null);
    this.paramForm.controls['school_location_id'].setValue(null);
    this.paramForm.controls['participant_category'].setValue(null);

    this.setPage(null, true);
  }

  onChangeParticipantCategory(item) {
    this.paramForm.controls['participant_category'].markAsTouched();
    this.paramForm.controls['participant_category'].setValue(item ? item.value : null);

    this.setPage(null, true);
  }

  onChangeSchoolLevelAndLocation(item) {
    this.paramForm.controls['school_location_id'].markAsTouched();
    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.paramForm.controls['school_level_id'].markAsTouched();
    this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.setPage(null, true);
  }

  onSort(event: SortEvent) {
    if (!event) {
      return;
    }
    this.pageParam.sorts = [
      { prop: event.prop, dir: event.dir === SortDirection.desc ? SortDirection.desc : SortDirection.asc },
    ];
    // get data & reset page
    this.setPage(1, true);
  }

  confirmDelete(batchId: number): void {
    Swal.fire({
      title: this.translate.instant('main.confirmation'),
      text: this.translate.instant('other.menu_admission.batch.list.delete_confirmation'),
      showCloseButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#cc8800',
      showCancelButton: true,
      icon: 'warning',
      cancelButtonText: this.translate.instant('main.cancel'),
      confirmButtonText: this.translate.instant('main.yes'),
      reverseButtons: true,
    }).then((result) => {
      if (result.isConfirmed) {
        this.onClickDelete(batchId);
      }
    });
  }

  setPage(pageNumber: number = 1, reset: boolean = false) {
    pageNumber = reset ? 1 : (pageNumber || this.currentPage || 1);
    if (reset) {
      this.datatableHide = true;
      this.loading.page = 0;
      this.pageParam.resetPage(50);
      this.rows = [];
      this.currentPage = 1;
    }

    this.currentPage = pageNumber;
    this.pageParam.page_number = pageNumber - 1;
    this.pageParam.size = 50;
    this.pageParam.offset = (pageNumber - 1) * 15;

    // counter of pages loading
    this.loading.page++;
    this.ref.detectChanges();

    this.getBatches().subscribe(
      (pagedData) => {
        if (!pagedData) {
          this.loading.page--;
          this.ref.detectChanges();
          return;
        }

        // update total count
        this.pageParam.total_elements = pagedData.page.total_elements;

        this.rows = pagedData.data || [];

        this.loading.page--;

        this.datatableHide = false;
        // detect changes
        this.ref.detectChanges();

        this.scrollTableToTop();
      },
      (error) => {
        this.datatableHide = false;

        this.loading.page--;
        // detect changes
        this.ref.detectChanges();
      },
    );
  }

  scrollTableToTop(): void {
    scrollLayoutToTop();
  }

  onShowSweetAlertParticipant(): void {
    Swal.fire({
      icon: 'error',
      title: 'Completed Participants are exist',
      text: 'You can not do this action!',
      confirmButtonColor: '#3085d6',
    });
  }

  decodeHtmlEntities(text: string): string {
    const textarea = document.createElement('textarea');
    textarea.innerHTML = text;
    return textarea.value;
  }

  onGetRegistrationStep(): FormArray {
    return this.batchForm.controls['registration_steps'] as FormArray;
  }

  onNewStep(step: any = null): FormGroup {
    let stepNotes = '';
    if (step.step_notes) {
      stepNotes = step.step_notes.replace('<p>', '');
      stepNotes = stepNotes.replace('</p>', '');
    }
    return new FormGroup({
      batch_step_id: new FormControl(step ? step.batch_step_id : null),
      step_name: new FormControl(step ? step.step_name : null),
      step_order: new FormControl(step ? step.step_order : null),
      step_notes: new FormControl(step ? stepNotes : null),
    });
  }

  onPushStep(step: any = null): void {
    this.onGetRegistrationStep().push(this.onNewStep(step));
  }
}
