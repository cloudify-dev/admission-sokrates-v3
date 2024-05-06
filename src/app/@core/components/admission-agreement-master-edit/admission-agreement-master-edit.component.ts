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
  import {NgbModal, NgbModalRef} from '@ng-bootstrap/ng-bootstrap';
  import swal from 'sweetalert2';
  import {CkeditorService} from '../../../@core/utils/ckeditor.service';
  import {FormArray, FormControl, FormGroup} from '@angular/forms';

  @Component({
    selector: 'skr-admission-agreement-master-edit',
    templateUrl: './admission-agreement-master-edit.component.html',
    styleUrls: ['./admission-agreement-master-edit.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
  })

  export class AdmissionAgreementEditComponent implements OnInit, OnChanges {
    @ViewChild('modalEditAgreement') modalEditAgreement;

    @Input() agreementMasterId = null;
    @Input() confirmation = false;
    @Input() open = false;

    @Output() close = new EventEmitter();
    @Output() confirmed = new EventEmitter();

    editAgreementForm: FormGroup;

    modalRef: NgbModalRef;

    constructor(
        private admissionService: AdmissionService,
        private toastr: NbToastrService,
        private ref: ChangeDetectorRef,
        private modal: NgbModal,
        public ckeditorService: CkeditorService,
      ) { }

    ngOnInit(): void {
        this.initEditForm();
    }

    ngOnChanges(changes: SimpleChanges): void {
        if (changes.open || changes.agreementMasterId) {
            if (!this.agreementMasterId) {
                return;
            }

            this.initModal();
        }
    }

    initEditForm() {
        this.editAgreementForm = new FormGroup({
          title: new FormControl(null),
          agreement_content: new FormControl(null),
        });
      }

      initModal(): void {
        this.modalRef = this.modal.open(this.modalEditAgreement, {
          size: 'xl',
          centered: true,
          backdrop: 'static',
          keyboard: false,
        });
      }
  }
