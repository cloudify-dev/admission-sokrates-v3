import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  Input,
  ChangeDetectorRef,
  ViewChild, Output, EventEmitter, OnChanges, SimpleChanges,
} from '@angular/core';
import admissionColumns from '../../data/admission-columns';
import { AdmissionService } from '../../api/admission.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import swal from 'sweetalert2';
import { saveAs } from 'file-saver';
import { code } from '../../data/code';
import { NbToastrService } from '@nebular/theme';

@Component({
  selector: 'skr-admission-candidate-export-excel',
  templateUrl: './admission-candidate-export-excel.component.html',
  styleUrls: ['./admission-candidate-export-excel.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdmissionCandidateExportExcelComponent implements OnInit, OnChanges {

  @ViewChild('modalExportExcel') modalExportExcel: any;

  @Input() academicYear = null;
  @Input() schoolLevelId = null;
  @Input() schoolLevelName = null;
  @Input() schoolLocationId = null;
  @Input() schoolLocationName = null;
  @Input() batchId = null;
  @Input() batchName = null;
  @Input() step = null;
  @Input() open = false;
  @Input() isWaitingList = false;
  @Input() action = null;

  @Output() close = new EventEmitter();

  subscription = null;
  loading = false;

  modalRef;
  columns = admissionColumns;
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

    if (this.isWaitingList) {
      this.loading = true;
      this.subscription =
        this
          .admissionService
          .candidateWaitingListExportExcel({
            academic_year: this.academicYear,
            school_level_id: this.schoolLevelId,
            school_location_id: this.schoolLocationId,
            batch_id: this.batchId,
            step: this.step,
            action: this.action,
            columns: JSON.stringify(this.columns
              .filter(i => i.is_checked === true)
              .map(i => i.column_name)),
          })
          .subscribe(res => {
            saveAs(res, `Sokrates - Waiting List - ${this.step}.xlsx`);
            this.loading = false;
            this.ref.markForCheck();
          }, error => {
            this.loading = false;
            this.toastr.danger(code.error.internal_server_error, code.error.error);
            this.ref.markForCheck();
          });
    } else {
      this.loading = true;
      this.subscription =
        this
          .admissionService
          .candidateExportExcel({
            academic_year: this.academicYear,
            school_level_id: this.schoolLevelId,
            school_location_id: this.schoolLocationId,
            batch_id: this.batchId,
            step: this.step,
            columns: JSON.stringify(this.columns
              .filter(i => i.is_checked === true)
              .map(i => i.column_name)),
          })
          .subscribe(res => {
            saveAs(res, `Sokrates - Admission - ${this.step}.xlsx`);
            this.loading = false;
            this.ref.markForCheck();
          }, error => {
            this.loading = false;
            this.toastr.danger(code.error.internal_server_error, code.error.error);
            this.ref.markForCheck();
          });
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.open && changes.open.currentValue) {
      this.initModal();
    }
  }

}
