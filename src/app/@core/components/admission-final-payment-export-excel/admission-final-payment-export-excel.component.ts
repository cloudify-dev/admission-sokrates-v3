import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  Input,
  ChangeDetectorRef,
  ViewChild, Output, EventEmitter, OnChanges, SimpleChanges,
} from '@angular/core';
import { AdmissionService } from '../../api/admission.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import swal from 'sweetalert2';
import { saveAs } from 'file-saver';
import { code } from '../../data/code';
import { NbToastrService } from '@nebular/theme';
import admissionFinalPaymentReportColumns from '../../data/admission-final-payment-columns';

@Component({
  selector: 'skr-admission-final-payment-export-excel',
  templateUrl: './admission-final-payment-export-excel.component.html',
  styleUrls: ['./admission-final-payment-export-excel.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdmissionFinalPaymentExportExcelComponent implements OnInit, OnChanges {

  @ViewChild('modalExportExcel') modalExportExcel: any;

  @Input() academicYear = null;
  @Input() schoolLevelId = null;
  @Input() schoolLocationId = null;
  @Input() startDate = null;
  @Input() endDate = null;
  @Input() paymentStatus = null;
  @Input() totalPayment = null;
  @Input() open = false;
  @Input() isWaitingList = false;

  @Output() close = new EventEmitter();

  subscription = null;
  loading = false;

  modalRef;
  columns = admissionFinalPaymentReportColumns;
  allColumnChecked = false;

  constructor(
    private admissionService: AdmissionService,
    private modal: NgbModal,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
  ) { }

  ngOnInit(): void {
    // this.initModal();
  }

  closeModal(): void {
    this.modal.dismissAll();
    this.close.emit(true);
  }

  initModal(): void {
    this.allColumnChecked = false;
    this.columns.forEach(item => item.is_checked = false);
    this.modalRef = this.modal.open(this.modalExportExcel, {
      size: 'xl',
      centered: true,
      backdrop: 'static',
      keyboard: false,
    });
  }

  onCheckAllColumn(item): void {
    this.columns.forEach(i => i.is_checked = item);
    this.allColumnChecked = item;
  }

  onCheckColumn(item, index: number): void {
    this.columns[index].is_checked = item;
    this.allColumnChecked = this.columns.filter(i => i.is_checked === true).length === this.columns.length;
  }

  onExportExcel(): void {
    if (this.columns.filter(item => item.is_checked === true).length === 0) {
      swal.fire({
        title: 'Warning!',
        text: 'Please select at least one column!',
        icon: 'warning',
        confirmButtonColor: '#3085d6',
        confirmButtonText: 'OK',
      });
      return;
    }

    if (!this.academicYear) {
      swal.fire({
        title: 'Warning!',
        text: 'Please select academic year!',
        icon: 'warning',
        confirmButtonColor: '#3085d6',
        confirmButtonText: 'OK',
      });
      return;
    }

    if (this.subscription) {
      this.subscription.unsubscribe();
    }

      this.loading = true;
      this.subscription =
        this
          .admissionService
          .finalPaymentExportExcel({
            academic_year: this.academicYear,
            school_level_id: this.schoolLevelId,
            school_location_id: this.schoolLocationId,
            start_date: this.startDate,
            end_date: this.endDate,
            payment_status: this.paymentStatus,
            total_payment: this.totalPayment,
            columns: JSON.stringify(this.columns
              .filter(i => i.is_checked === true)
              .map(i => i.column_name)),
          })
          .subscribe(res => {
            saveAs(res, `Sokrates - Admission - Final Payment Report.xlsx`);
            this.loading = false;
            this.ref.markForCheck();
          }, error => {
            this.loading = false;
            this.toastr.danger(code.error.internal_server_error, code.error.error);
            this.ref.markForCheck();
          });

  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.open && changes.open.currentValue) {
      this.initModal();
    }
  }

}
