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
import { FinanceService } from '../../api/finance.service';

@Component({
  selector: 'skr-admission-candidate-discount-approval',
  templateUrl: './admission-candidate-discount-approval.component.html',
  styleUrls: ['./admission-candidate-discount-approval.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdmissionCandidateDiscountApprovalComponent implements OnInit, OnChanges {

  @ViewChild('modalDiscount') modalDiscount;

  @Input() open = false;
  @Input() discountDetails = null;

  @Output() close = new EventEmitter();
  @Output() confirmed = new EventEmitter();

  subscription = {
    confirmation: null,
    payment: null,
    discountIds: null,
  };

  loading = {
    confirmation: false,
    payment: false,
    discountIds: false,
  };

  items: any;
  candidateDiscounts: any;

  modalRef;

  constructor(
    private admissionService: AdmissionService,
    private financeService: FinanceService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private modal: NgbModal,
  ) { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.open) {
      if (this.open === true) {
        if (!this.discountDetails) {
          return;
        }

        this.candidateDiscounts = [];
        this.getCandidatesDiscounts();

        this.initModal();
      }
    }
  }

  closeModal(): void {
    this.modal.dismissAll();
    this.close.emit(true);
  }

  initModal(): void {
    this.modalRef = this.modal.open(this.modalDiscount, {
      size: 'xl',
      centered: true,
      backdrop: 'static',
      keyboard: false,
    });
  }

  getMasterDiscount(): void {
    if (this.subscription.discountIds) {
      this.subscription.discountIds.unsubscribe();
    }

    this.loading.discountIds = true;

    this.subscription.discountIds =
      this
        .financeService
        .admissionDiscountSelectList()
        .subscribe(res => {
          if (res.status) {
            this.items = res.data;
            for (const discountId of this.candidateDiscounts) {
              const index = this.items.findIndex(item => +item.discount_id === +discountId.discount_id);
              if (index !== -1) {
                discountId.discount_name = this.items[index].discount_name;
              }
            }
          } else {
            this.toastr.danger(res.message, code.error.error);
          }

          this.loading.discountIds = false;
          this.ref.detectChanges();
        }, err => {
          this.loading.discountIds = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
  }

  getCandidatesDiscounts(): void {
    if (this.subscription.discountIds) {
      this.subscription.discountIds.unsubscribe();
    }

    this.loading.discountIds = true;

    this.subscription.discountIds =
      this
        .admissionService
        .candidateDiscountDetails(this.discountDetails.candidate_id)
        .subscribe(res => {
          if (res.status) {
            this.candidateDiscounts = res.data;
            this.getMasterDiscount();
          } else {
            this.loading.discountIds = false;
            this.toastr.danger(res.message, code.error.error);
          }
          this.ref.detectChanges();
        }, err => {
          this.loading.discountIds = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
  }

  confirmDiscount(confirm: boolean, data: any): void {
    if (this.subscription.confirmation) {
      this.subscription.confirmation.unsubscribe();
    }

    this.loading.confirmation = true;
    this.subscription.confirmation =
      this
        .admissionService
        .confirmDiscount(
          this.discountDetails.candidate_id, {
          discount_id: data.discount_id,
          approval: confirm,
        })
        .subscribe(res => {
          if (res.status) {
            this.toastr.success(code.success.data_saved, code.success.success);
            this.getCandidatesDiscounts();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.confirmation = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.confirmation = false;
          this.ref.detectChanges();
        });
  }
}
