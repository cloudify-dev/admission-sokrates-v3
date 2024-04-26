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
import {code} from '../../data/code';
import {AdmissionService} from '../../api/admission.service';
import {NbToastrService} from '@nebular/theme';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import swal from 'sweetalert2';

@Component({
  selector: 'skr-admission-candidate-allow-generate-nis',
  templateUrl: './admission-candidate-allow-generate-nis.component.html',
  styleUrls: ['./admission-candidate-allow-generate-nis.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdmissionCandidateAllowGenerateNisComponent implements OnInit, OnChanges {

  @ViewChild('modalAllowGenerateNis') modalAllowGenerateNis;

  @Input() open = false;
  @Input() isFinalPayment = false;
  @Input() confirmation = false;
  @Input() registrationOnly = false;

  @Output() close = new EventEmitter();
  @Output() confirmed = new EventEmitter();

  subscription = {
    confirmation: null,
    payment: null,
  };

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
  };

  isPaymentGateway = false;

  modalRef;

  constructor(
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private modal: NgbModal,
  ) { }

  ngOnInit(): void {

  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.open.currentValue) {
      this.initModal();
    }
  }

  closeModal(): void {
    this.modal.dismissAll();
    this.close.emit(true);
  }

  initModal(): void {
    this.modalRef = this.modal.open(this.modalAllowGenerateNis, {
      size: 'xl',
      centered: true,
      backdrop: 'static',
      keyboard: false,
    });
  }

}
