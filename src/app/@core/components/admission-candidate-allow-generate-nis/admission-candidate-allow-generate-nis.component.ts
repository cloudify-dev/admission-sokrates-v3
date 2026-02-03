import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  ViewChild,
  Input,
  Output,
  OnChanges, SimpleChanges, EventEmitter,
} from '@angular/core';
import { code } from '../../data/code';
import { AdmissionService } from '../../api/admission.service';
import { NbToastrService } from '@nebular/theme';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import swal from 'sweetalert2';
import { PagedData, PageInfo, PageParam } from '../../../@core/data/page';
import { SortDirection, SortType } from '@swimlane/ngx-datatable';
import { FormControl, FormGroup, Validators, FormBuilder } from '@angular/forms';
import { debounceTime, map } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Component({
  selector: 'skr-admission-candidate-allow-generate-nis',
  templateUrl: './admission-candidate-allow-generate-nis.component.html',
  styleUrls: ['./admission-candidate-allow-generate-nis.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdmissionCandidateAllowGenerateNisComponent implements OnInit, OnChanges {

  @ViewChild('modalAllowGenerateNis') modalAllowGenerateNis;
  @ViewChild('tableAdmissionFeeTransactionList') table;

  @Input() open = false;
  @Input() isFinalPayment = false;
  @Input() confirmation = false;
  @Input() registrationOnly = false;
  @Input() academicYear = null;
  @Input() schoolLevelId = null;
  @Input() schoolLocationId = null;
  @Input() batchId = null;

  @Output() close = new EventEmitter<boolean>();
  @Output() confirmed = new EventEmitter<boolean>();

  search: FormControl = new FormControl(null);

  pageParam = new PageParam({
    sorts: [
      { prop: 'school_location_name', dir: SortDirection.asc },
      { prop: 'batch_name', dir: SortDirection.asc },
      { prop: 'start_datetime', dir: SortDirection.asc },
      { prop: 'end_datetime', dir: SortDirection.asc },
    ],
  });

  form: FormGroup;

  subscription = {
    confirmation: null,
    payment: null,
    delete: null,
    table: null,
    save: null,
    detail: null,
    search: null,
  };

  error = null;

  items = {
    hide: false,
    fee_relation: [],
    final_payment: [],
    registration_payment: [],
    total_final_payment: 0,
    total_remaining: 0,
  };

  loading = {
    confirmation: false,
    payment: false,
    delete: {},
    table: false,
    save: false,
    detail: false,
    page: false,
  };

  isPaymentGateway = false;

  feeRelations = [];

  modalRef;

  rows: Array<any> = [];
  cache = {};
  sortType = SortType;
  row = null;

  allColumnChecked = false;

  isAllowSubmit = false;

  constructor(
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private modal: NgbModal,
    private formBuilder: FormBuilder,
  ) { }

  ngOnInit(): void {

  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.open && changes.open.currentValue) {
      this.initModal();
      this.getCandidatePaymentDetail();
    }
  }

  closeModal(): void {
    this.close.emit(true);
    this.modal.dismissAll();
  }

  initModal(): void {
    this.allColumnChecked = false;

    this.isAllowSubmit = false;
    this.modalRef = this.modal.open(this.modalAllowGenerateNis, {
      size: 'xl',
      centered: true,
      backdrop: 'static',
      keyboard: false,
    });
  }


  getCandidatePaymentDetail(): void {
    if (this.subscription.payment) {
      this.subscription.payment.unsubscribe();
    }

    this.loading.payment = true;

    this.subscription.payment = this.admissionService.admissionFeeTransactionsV2({
      academic_year: this.academicYear || null,
      school_level_id: this.schoolLevelId || null,
      school_location_id: this.schoolLocationId || null,
      batch_id: this.batchId || null,
    }).
      subscribe(i => {

        if (i.status) {
          this.feeRelations = i.data;
        } else {

          this.error = i.message;
          this.toastr.danger(i.message, code.error.error);
        }
        this.loading.payment = false;
        this.ref.detectChanges();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.payment = false;
        this.ref.detectChanges();
      });
  }

  onCheckAllColumn(event): void {
    try {
      if (this.feeRelations.length > 0) {
        this.feeRelations.forEach(i => i.is_checked = event);
        this.allColumnChecked = event;
        this.isAllowSubmit = event;
        this.ref.detectChanges();
      }
    } catch (err) {
      console.error(err);
      this.toastr.danger(err);
    }
  }


  onCheckColumn(event: any, index: number): void {
    try {
      let j = 0;
      this.feeRelations.forEach(i => {
        if (j === index) {
          i.is_checked = event;
          this.isAllowSubmit = true;
        }
        j++;
      });

      if (!event) {
        let anyChecked = false;
        this.feeRelations.forEach(i => {
          if (i.is_checked) {
            anyChecked = true;
          }
        });

        if (!anyChecked) {
          this.isAllowSubmit = false;
        }
      }

      this.ref.detectChanges();
    } catch (err) {
      console.error(err);
      this.toastr.danger(err);
    }
  }

  candidatesAllowGenerateNis(): void {
    this.loading.page = true;
    this.ref.detectChanges();
    swal.fire({
      icon: 'warning',
      title: 'Information',
      text: 'Are you sure to allow this candidates to be generated NIS?',
      showCancelButton: true,
      confirmButtonText: 'Yes',
      allowOutsideClick: false,
      reverseButtons: true,
    }).then(async (result) => {
      if (result.isConfirmed) {
        this
          .admissionService
          .candidatesAllowGenerateNIS(
            this.feeRelations)
          .subscribe(res => {
            if (res.status) {
              this.toastr.success(code.success.data_saved, code.success.success);
              this.close.emit(true);
              this.confirmed.emit(true);
              this.modal.dismissAll();
            } else {
              this.toastr.danger(res.message, code.error.error);
            }
            this.loading.page = false;
            this.ref.detectChanges();
          }, err => {
            this.loading.page = false;
            this.toastr.danger(code.error.internal_server_error, code.error.error);
            this.ref.detectChanges();
          });
      }
    });
  }

}
