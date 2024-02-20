import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  ViewChild,
} from '@angular/core';
import {FormArray, FormControl, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import { AuthService } from '../../../../@core/api/auth.service';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';
import {AdmissionService} from '../../../../@core/api/admission.service';
import {AdmissionBatchModel} from '../../../../@core/data/admission-batch';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {Observable, Subscription} from 'rxjs';
import {map} from 'rxjs/operators';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import * as moment from 'moment';
import {
  PERMISSION_ADMISSION_BATCH_ADD,
  PERMISSION_ADMISSION_BATCH_EDIT,
  PERMISSION_ADMISSION_BATCH_REMOVE,
  PERMISSION_ADMISSION_BATCH_VIEW,
} from '../../../../@core/data/permissions';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'skr-batch-list',
  templateUrl: './batch-list.component.html',
  styleUrls: ['./batch-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BatchListComponent implements OnInit {

  @ViewChild('modalViewBatchDetail') modalViewBatchDetail: any;
  @ViewChild('tableBatchList') table: any;

  pageParam = new PageParam({
    sorts: [
      {prop: 'school_location_name', dir: SortDirection.asc},
      {prop: 'batch_name', dir: SortDirection.asc},
      {prop: 'start_datetime', dir: SortDirection.asc},
      {prop: 'end_datetime', dir: SortDirection.asc},
    ],
  });

  loading = {
    view: false,
    delete: {},
    page: false,
    buttonStatus: {},
    buttonEdit: {},
    checkParticipant: {},
  };

  subscription = {
    list: null,
    delete: null,
    check: null,
  };

  permissions = {
    add: PERMISSION_ADMISSION_BATCH_ADD,
    edit: PERMISSION_ADMISSION_BATCH_EDIT,
    delete: PERMISSION_ADMISSION_BATCH_REMOVE,
    view: PERMISSION_ADMISSION_BATCH_VIEW,
  };

  error = null;
  rows: Array<any> = [];
  cache = {};
  sortType = SortType;
  search: FormControl = new FormControl(null);
  searchSubscription: Subscription;
  paramForm: FormGroup;
  batchForm: FormGroup;
  modalRef;
  participants: Array<any>;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public auth: AuthService,
    private modal: NgbModal,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.initParamForm();
    this.initBatchForm();
  }

  getBatches(): Observable<PagedData<AdmissionBatchModel>> {
    return this.admissionService.batchList({
      ...PageParam.encode(this.pageParam),
      search: this.search.value,
      academic_year: this.paramForm.value.academic_year_val || null,
      school_level_id: this.paramForm.value.school_level_id || null,
      school_location_id: this.paramForm.value.school_location_id || null,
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

  initParamForm(): void {
    this.paramForm = new FormGroup({
      'academic_year_val': new FormControl(null),
      'school_location_id': new FormControl(null),
      'school_level_id': new FormControl(null),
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
    this.loading.checkParticipant[value] = true;
    this.participants = null;
    this.admissionService.checkParticipant(value)
      .subscribe(response => {
        if (response.status) {
          this.participants = response.data;
          if (this.participants.length !== 0) {
            this.onShowSweetAlertParticipant();
          } else {
            this.router.navigate([`./${value}/edit`], {relativeTo: this.route});
          }
          this.loading.checkParticipant[value] = false;
        } else {
          this.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error);
          this.loading.checkParticipant[value] = false;
        }
      });
  }

  onClickDelete(value): void {
    if (this.subscription.check) {
      this.subscription.check.unsubscribe();
    }
    this.loading.delete[value] = true;
    this.participants = null;
    this.subscription.check =
      this
        .admissionService
        .checkParticipant(value)
        .subscribe(response => {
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
    this.subscription.delete =
      this
        .admissionService
        .batchDelete(value)
        .subscribe(res => {
          if (res.status) {
            const batchIdx = this.rows.findIndex(i => {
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
        }, error => {
          this.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.delete[value] = false;
        });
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
    this.admissionService.batchDetail(batchId)
      .subscribe(response => {
        if (response.status) {
          const batch = response.data;

          if (batch.max_register !== 'Unlimited') {
            batch.max_register = batch.max_register + ' Orang';
          }

          if (batch.max_accepted !== 'Unlimited') {
            batch.max_accepted = batch.max_accepted + ' Orang';
          }

          this.batchForm.patchValue({
            batch_id: batch.batch_id,
            academic_year: batch.academic_year,
            school_location_id: batch.school_location_id,
            school_location_name: batch.school_location_name,
            batch_name: batch.batch_name,
            participant_category: batch.participant_category,
            batch_notes: batch.batch_notes,
            start_datetime: moment(batch.start_datetime).format('D MMMM YYYY'),
            end_datetime: moment(batch.end_datetime).format('D MMMM YYYY'),
            start_time: moment(batch.start_datetime).format('HH:mm'),
            end_time: moment(batch.end_datetime).format('HH:mm'),
            form_code: batch.form_code,
            registration_payment_date: batch.registration_payment_date,
            registration_payment_amount: batch.registration_payment_amount,
            payment_first: batch.payment_first,
            final_payments: batch.final_payments,
            is_online: batch.is_online,
            is_offline: batch.is_offline,
            has_required_files: batch.has_required_files,
            max_register: batch.max_register,
            max_accepted: batch.max_accepted,
          });

          const steps = batch.registration_steps;

          for (let i = 0; i < steps.length; i++) {
            for (let j = 0; j < steps.length; j++) {
              if (steps[j].step_order > steps[i].step_order) {
                const temp = steps[i];
                steps[i] = steps[j];
                steps[j] = temp;
              }
            }
          }

          steps.forEach(step => {
            this.onPushStep(step);
          });

          if (this.batchForm.value.registration_payment_date) {
            this.batchForm.controls['registration_payment_date'].patchValue(moment(batch.registration_payment_date).format('D MMMM YYYY'));
          }

          if (!this.batchForm.value.is_online) {
            this.batchForm.controls['is_online'].patchValue(false);
          }

          if (!this.batchForm.value.is_offline) {
            this.batchForm.controls['is_offline'].patchValue(false);
          }

          if (this.batchForm.value.batch_notes) {
            this.batchForm.controls['batch_notes'].patchValue(this.batchForm.controls['batch_notes'].value.replace('<p>', ''));
            this.batchForm.controls['batch_notes'].patchValue(this.batchForm.controls['batch_notes'].value.replace('</p>', ''));
          }
        } else {
          this.error = response.message;
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading.view = false;
        this.ref.detectChanges();
      }, error => {
        this.loading.view = false;
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      });
  }

  onChangeAcademicYear(item) {
    this.paramForm.controls['academic_year_val'].markAsTouched();
    this.paramForm.controls['academic_year_val'].setValue(item ? item.academic_year_val : null);

    this.paramForm.controls['school_level_id'].setValue(null);
    this.paramForm.controls['school_location_id'].setValue(null);

    this.setPage(null, true);
  }
  onChangeSchoolLevelAndLocation(item) {
    this.paramForm.controls['school_location_id'].markAsTouched();
    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.paramForm.controls['school_level_id'].markAsTouched();
    this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.setPage(null, true);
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
      this.cache = {};
    }

    // current page number is determined by last call to setPage
    this.pageParam.fromPageInfo(pageInfo, true);

    // don't load same data twice
    if (this.cache[this.pageParam.page_number]) {
      return;
    }
    this.cache[this.pageParam.page_number] = true;

    // counter of pages loading
    this.loading.page = true;
    this.ref.detectChanges();

    if (this.subscription.list) {
      this.subscription.list.unsubscribe();
    }

    this.subscription.list = this.getBatches()
      .subscribe(pagedData => {
        if (!pagedData) {
          this.loading.page = false;
          this.ref.detectChanges();
          return;
        }

        // update total count
        this.pageParam.total_elements = pagedData.page.total_elements;


        // create array to store data if missing
        if (!this.rows || this.rows.length === 0) {
          // length should be total count
          this.rows = new Array<AdmissionBatchModel>(pagedData.page.total_elements || 0);
        }

        // calc starting index
        const start = pagedData.page.offset - pagedData.page.size;
        // add new items in correct position
        const rows = [...this.rows];
        // Insert new rows into correct position
        rows.splice(start, pagedData.page.size, ...pagedData.data);
        // Set rows to our new rows for display
        this.rows = rows;

        this.loading.page = false;

        // detect changes
        this.ref.detectChanges();
      }, error => {
        this.loading.page = false;
        // detect changes
        this.ref.detectChanges();
      });
  }

  onShowSweetAlertParticipant(): void {
    Swal.fire({
      icon: 'error',
      title: 'Completed Participants are exist',
      text: 'You can not do this action!',
      confirmButtonColor: '#3085d6',
    });
  }

  onGetRegistrationStep(): FormArray {
    return (this.batchForm.controls['registration_steps']) as FormArray;
  }

  onNewStep(step: any = null): FormGroup {
    let stepNotes = '';
    if (step.step_notes) {
      stepNotes = step.step_notes.replace('<p>', '');
      stepNotes = stepNotes.replace('</p>', '');
    }
    return new FormGroup({
      'batch_step_id': new FormControl(step ? step.batch_step_id : null),
      'step_name': new FormControl(step ? step.step_name : null),
      'step_order': new FormControl(step ? step.step_order : null),
      'step_notes': new FormControl(step ? stepNotes : null),
    });
  }

  onPushStep(step: any = null): void {
    this.onGetRegistrationStep().push(
      this.onNewStep(step),
    );
  }

  toggleExpandRow(row) {
    this.table.rowDetail.toggleExpandRow(row);
  }

}
