import { Component, OnInit, Input, Output, EventEmitter, ChangeDetectorRef, ViewChild } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { NbToastrService } from '@nebular/theme';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { TranslateService } from '@ngx-translate/core';
import { AdmissionService } from '../../api/admission.service';
import { CkeditorService } from '../../utils/ckeditor.service';
import { code } from '../../data/code';
import { CKEditor5 } from '../../utils/plugins/ckeditor5-angular';
import Swal from 'sweetalert2/dist/sweetalert2.js';

@Component({
  selector: 'skr-admission-candidate-agreement-upsert',
  templateUrl: './admission-candidate-agreement-upsert.component.html',
  styleUrls: ['./admission-candidate-agreement-upsert.component.scss'],
})
export class AdmissionCandidateAgreementUpsertComponent implements OnInit {
  @ViewChild('modalAgreementUpsert') modalAgreementUpsert: any;

  @Input() mode: 'add' | 'edit' = 'add';
  @Input() agreementMasterId: number = null;

  @Output() onSuccess = new EventEmitter<void>();
  @Output() onClose = new EventEmitter<void>();
  @Output() onLoadingChange = new EventEmitter<boolean>();

  loading = {
    view: false,
    submit: false,
  };

  tagging = [];
  modalRef;
  agreementCurrentContent = null;
  signatureCount = 0;
  lockedSchoolLocations: any[] = [];

  agreementForm: FormGroup;
  tempValueForm: FormGroup;

  ngbModalOptions: NgbModalOptions = {
    backdrop: 'static',
    keyboard: false,
    size: 'xl',
    centered: true,
  };

  constructor(
    private modal: NgbModal,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private translate: TranslateService,
    public ckeditorService: CkeditorService,
  ) {}

  ngOnInit(): void {
    this.initForms();
  }

  get isPublished(): boolean {
    return this.agreementForm.controls['agreement_active_status'].value === 'PUBLISHED';
  }

  set isPublished(value: boolean) {
    this.agreementForm.controls['agreement_active_status'].setValue(value ? 'PUBLISHED' : 'UNPUBLISHED');
  }

  onTogglePublished(checked: boolean): void {
    this.isPublished = checked;
    this.ref.detectChanges();
  }

  initForms() {
    this.agreementForm = new FormGroup({
      school_location_ids: new FormControl([]),
      title: new FormControl(null),
      agreement_content: new FormControl(null),
      tagging: new FormControl(null),
      agreement_active_status: new FormControl('PUBLISHED'),
    });

    this.tempValueForm = new FormGroup({
      school_location_ids: new FormControl([]),
      title: new FormControl(null),
      agreement_content: new FormControl(null),
      agreement_active_status: new FormControl(null),
    });
  }

  open(): void {
    if (this.mode === 'add') {
      this.openModalForAdd();
    } else if (this.mode === 'edit') {
      this.openModalForEdit();
    }
  }

  openModalForAdd(): void {
    this.loading.submit = false;
    this.signatureCount = 0;
    this.lockedSchoolLocations = [];
    this.agreementForm.reset();
    this.agreementForm.controls['school_location_ids'].setValue([]);
    this.agreementForm.controls['agreement_active_status'].setValue('PUBLISHED');
    this.ref.detectChanges();
    this.modalRef = this.modal.open(this.modalAgreementUpsert, this.ngbModalOptions);
  }

  openModalForEdit(): void {
    if (!this.agreementMasterId) {
      this.toastr.danger('Agreement Master ID is required', code.error.error);
      return;
    }

    this.loading.view = true;
    this.onLoadingChange.emit(true);
    this.ref.detectChanges();

    this.admissionService.loadAgreementMasterDetail(this.agreementMasterId).subscribe(
      (response) => {
        if (response.status) {
          this.lockedSchoolLocations = response.data.locked_school_locations || [];
          this.agreementForm.controls['title'].setValue(response.data.agreement_title);
          this.agreementForm.controls['school_location_ids'].setValue(
            Array.from(
              new Set([
                ...this.normalizeSchoolLocationIds(response.data.school_location_ids),
                ...this.lockedSchoolLocations.map((location) => +location.school_location_id),
              ]),
            ),
          );
          this.agreementForm.controls['agreement_content'].setValue(response.data.agreement_content);
          this.agreementForm.controls['agreement_active_status'].setValue(
            response.data.agreement_active_status || 'PUBLISHED',
          );

          this.tempValueForm.controls['title'].setValue(response.data.agreement_title);
          this.tempValueForm.controls['school_location_ids'].setValue(
            this.normalizeSchoolLocationIds(response.data.school_location_ids),
          );
          this.tempValueForm.controls['agreement_content'].setValue(response.data.agreement_content);
          this.tempValueForm.controls['agreement_active_status'].setValue(
            response.data.agreement_active_status || 'PUBLISHED',
          );

          // Store signature count for validation
          this.signatureCount = response.data.signature_count || 0;

          this.loading.view = false;
          this.onLoadingChange.emit(false);
          this.modalRef = this.modal.open(this.modalAgreementUpsert, this.ngbModalOptions);
        } else {
          this.loading.view = false;
          this.onLoadingChange.emit(false);
          if (response.data && response.data.pop_up) {
            Swal.fire({
              title: 'Error!',
              text: response.message,
              icon: 'warning',
              confirmButtonColor: '#3085d6',
              confirmButtonText: 'OK',
              allowOutsideClick: false,
            });
          } else {
            this.toastr.danger(response.message, code.error.error);
          }
        }
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.view = false;
        this.onLoadingChange.emit(false);
        this.ref.detectChanges();
      },
    );
  }

  submitAgreement(): void {
    if (this.normalizeSchoolLocationIds(this.agreementForm.controls['school_location_ids'].value).length === 0) {
      this.toastr.warning(
        this.translate.instant('other.menu_admission.agreement.add.required_school_location'),
        code.error.error,
      );
      return;
    }

    if (this.mode === 'add') {
      this.submitAddNewAgreement();
    } else if (this.mode === 'edit') {
      this.submitEditAgreement();
    }
  }

  submitAddNewAgreement(): void {
    this.loading.submit = true;
    this.onLoadingChange.emit(true);
    this.ref.detectChanges();

    this.admissionService.addNewAgreement(this.agreementForm.value).subscribe(
      (response) => {
        if (response.status) {
          this.modal.dismissAll();
          this.loading.submit = false;
          this.onLoadingChange.emit(false);
          Swal.fire({
            title: 'Information!',
            text: 'Data inserted successfully',
            icon: 'success',
            confirmButtonColor: '#3085d6',
            confirmButtonText: 'OK',
            allowOutsideClick: false,
          }).then((res2) => {
            if (res2.isConfirmed) {
              this.onSuccess.emit();
            }
          });
        } else {
          this.loading.submit = false;
          this.onLoadingChange.emit(false);
          if (response.data && response.data.pop_up) {
            Swal.fire({
              title: 'Error!',
              text: response.message,
              icon: 'warning',
              confirmButtonColor: '#3085d6',
              confirmButtonText: 'OK',
              allowOutsideClick: false,
            });
          } else {
            this.toastr.danger(response.message, code.error.error);
          }
        }
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.submit = false;
        this.onLoadingChange.emit(false);
        this.ref.detectChanges();
      },
    );
  }

  submitEditAgreement(): void {
    this.loading.submit = true;
    this.onLoadingChange.emit(true);
    this.ref.detectChanges();

    // Check if no changes detected
    if (
      this.tempValueForm.controls['title'].value === this.agreementForm.controls['title'].value &&
      this.sameSchoolLocations(
        this.tempValueForm.controls['school_location_ids'].value,
        this.agreementForm.controls['school_location_ids'].value,
      ) &&
      this.tempValueForm.controls['agreement_content'].value ===
        this.agreementForm.controls['agreement_content'].value &&
      this.tempValueForm.controls['agreement_active_status'].value ===
        this.agreementForm.controls['agreement_active_status'].value
    ) {
      Swal.fire({
        title: 'Information!',
        text: 'No changes detected. Skip to update data.',
        icon: 'warning',
        confirmButtonColor: '#3085d6',
        confirmButtonText: 'OK',
        allowOutsideClick: false,
      });
      this.loading.submit = false;
      this.onLoadingChange.emit(false);
      this.ref.detectChanges();
      return;
    }

    // Check if there are signatures
    const documentChanged =
      this.tempValueForm.controls['title'].value !== this.agreementForm.controls['title'].value ||
      this.tempValueForm.controls['agreement_content'].value !==
        this.agreementForm.controls['agreement_content'].value ||
      this.tempValueForm.controls['agreement_active_status'].value !==
        this.agreementForm.controls['agreement_active_status'].value;
    if (this.signatureCount > 0 && documentChanged) {
      this.loading.submit = false;
      this.onLoadingChange.emit(false);
      this.ref.detectChanges();

      const warningText = this.translate.instant('other.menu_admission.agreement.edit.cannot_edit_warning');
      const signaturesText = this.translate.instant('other.menu_admission.agreement.edit.signatures_text');
      const questionText = this.translate.instant('other.menu_admission.agreement.edit.create_new_question');
      const yesButton = this.translate.instant('other.menu_admission.agreement.edit.yes_create_new');
      const noButton = this.translate.instant('other.menu_admission.agreement.edit.no_cancel');

      Swal.fire({
        title: 'Warning!',
        html: `${warningText} <strong>${this.signatureCount}</strong> ${signaturesText}<br><br>${questionText}`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: yesButton,
        cancelButtonText: noButton,
        allowOutsideClick: false,
        reverseButtons: true,
      }).then((result) => {
        if (result.isConfirmed) {
          // User wants to create new agreement
          this.convertEditToAdd();
        }
      });
      return;
    }

    // Proceed with edit if no signatures
    this.admissionService.submitEditAgreement(this.agreementMasterId, this.agreementForm.value).subscribe(
      (response) => {
        if (response.status) {
          this.modal.dismissAll();
          this.loading.submit = false;
          this.onLoadingChange.emit(false);
          Swal.fire({
            title: 'Information!',
            text: 'Data updated successfully',
            icon: 'success',
            confirmButtonColor: '#3085d6',
            confirmButtonText: 'OK',
            allowOutsideClick: false,
          }).then((res2) => {
            if (res2.isConfirmed) {
              this.onSuccess.emit();
            }
          });
        } else {
          this.loading.submit = false;
          this.onLoadingChange.emit(false);
          if (response.data && response.data.pop_up) {
            Swal.fire({
              title: 'Error!',
              text: response.message,
              icon: 'warning',
              confirmButtonColor: '#3085d6',
              confirmButtonText: 'OK',
              allowOutsideClick: false,
            });
          } else {
            this.toastr.danger(response.message, code.error.error);
          }
        }
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.submit = false;
        this.onLoadingChange.emit(false);
        this.ref.detectChanges();
      },
    );
  }

  convertEditToAdd(): void {
    // Close current modal
    this.modal.dismissAll();

    // Store current form values
    const currentTitle = this.agreementForm.controls['title'].value;
    const currentSchoolLocationIds = this.agreementForm.controls['school_location_ids'].value;
    const currentContent = this.agreementForm.controls['agreement_content'].value;
    const currentStatus = this.agreementForm.controls['agreement_active_status'].value;

    // Switch to add mode
    this.mode = 'add';
    this.lockedSchoolLocations = [];
    this.agreementMasterId = null;
    this.signatureCount = 0;

    // Reset and populate form with edited values
    this.agreementForm.reset();
    this.agreementForm.controls['school_location_ids'].setValue(currentSchoolLocationIds);
    this.agreementForm.controls['title'].setValue(currentTitle);
    this.agreementForm.controls['agreement_content'].setValue(currentContent);
    this.agreementForm.controls['agreement_active_status'].setValue(currentStatus);

    this.ref.detectChanges();

    // Open add modal
    this.modalRef = this.modal.open(this.modalAgreementUpsert, this.ngbModalOptions);
  }

  closeModal(): void {
    this.modal.dismissAll();
    this.onClose.emit();
    this.ref.detectChanges();
  }

  onInputChange(event: CKEditor5.Editor) {
    if (event.data && event.data === '@') {
      this.admissionService.getAgreementTemplateTagging().subscribe(
        (response) => {
          if (response.status) {
            this.tagging = response.data;
          }
        },
        (err) => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        },
      );
    }

    this.agreementCurrentContent = event;
    this.ref.detectChanges();
    return event;
  }

  onChangeTagging(event) {
    if (!event.target.value) {
      return null;
    }

    const editor = this.agreementCurrentContent.srcElement.ckeditorInstance;
    const model = editor.model;
    const selection = model.document.selection;
    const insertPosition = selection.getFirstPosition();

    model.change((writer) => {
      if (!selection.isCollapsed) {
        writer.remove(selection.getFirstRange());
      }
      writer.insertText(event.target.value, insertPosition);
    });

    this.tagging = [];
    this.ref.detectChanges();
  }

  onSchoolLocationIdsChange(schoolLocationIds: number[]): void {
    this.agreementForm.controls['school_location_ids'].setValue(this.normalizeSchoolLocationIds(schoolLocationIds));
    this.agreementForm.controls['school_location_ids'].markAsDirty();
  }

  private sameSchoolLocations(first: any, second: any): boolean {
    const firstIds = this.normalizeSchoolLocationIds(first).sort((a, b) => a - b);
    const secondIds = this.normalizeSchoolLocationIds(second).sort((a, b) => a - b);
    return firstIds.length === secondIds.length && firstIds.every((id, index) => id === secondIds[index]);
  }

  private normalizeSchoolLocationIds(value: any): number[] {
    let values = value;
    if (typeof values === 'string') {
      try {
        values = JSON.parse(values);
      } catch {
        values = [];
      }
    }
    if (!Array.isArray(values)) {
      return [];
    }
    return Array.from(new Set(values.map(Number).filter((id) => Number.isInteger(id) && id > 0)));
  }
}
