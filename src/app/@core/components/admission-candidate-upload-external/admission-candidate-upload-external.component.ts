import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  Input,
  ChangeDetectorRef,
  ViewChild,
  Output,
  EventEmitter,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import { AdmissionService } from '../../api/admission.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NbToastrService } from '@nebular/theme';
import { environment } from '../../../../environments/environment';
import { AuthService } from '../../api/auth.service';
import { FormControl, FormGroup } from '@angular/forms';
import { PERMISSION_ADMISSION_ADMIN_REGISTRATION } from '../../data/permissions';
import { AdmissionCandidateUploadGridComponent } from '../admission-candidate-upload-grid/admission-candidate-upload-grid.component';

@Component({
  selector: 'skr-admission-candidate-upload-external',
  templateUrl: './admission-candidate-upload-external.component.html',
  styleUrls: ['./admission-candidate-upload-external.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdmissionCandidateUploadExternalComponent implements OnInit, OnChanges {
  @ViewChild('modalUploadExternal') modalUploadExternal: any;

  @Input() tenantUuid: string;
  @Input() open = false;

  @Output() close = new EventEmitter();
  /** Emitted after the grid saved candidates, so the list can be refreshed. */
  @Output() saved = new EventEmitter<boolean>();

  subscription = null;
  loading = false;

  modalRef;
  paramForm: FormGroup;

  constructor(
    private admissionService: AdmissionService,
    private modal: NgbModal,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    public auth: AuthService,
  ) {}

  ngOnInit(): void {
    this.initParamForm();
  }

  initParamForm() {
    this.paramForm = new FormGroup({
      academic_year: new FormControl(null),
      school_level_id: new FormControl(null),
      school_level_name: new FormControl(null),
      school_location_id: new FormControl(null),
      school_location_name: new FormControl(null),
      batch_id: new FormControl(null),
      batch_name: new FormControl(null),
    });
  }

  onChangeAcademicYear(item): void {
    this.paramForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);

    this.paramForm.controls['school_location_id'].setValue(null);
    this.paramForm.controls['school_location_name'].setValue(null);
    this.paramForm.controls['school_level_id'].setValue(null);
    this.paramForm.controls['school_level_name'].setValue(null);
    this.paramForm.controls['batch_id'].setValue(null);
    this.paramForm.controls['batch_name'].setValue(null);
  }

  onChangeSchoolLevelAndLocation(item) {
    this.paramForm.controls['school_location_id'].markAsTouched();
    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);
    this.paramForm.controls['school_location_name'].setValue(
      item ? item.school_location_name || item.school_short_name : null,
    );

    this.paramForm.controls['school_level_id'].markAsTouched();
    this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);
    this.paramForm.controls['school_level_name'].setValue(item ? item.school_level_name : null);

    this.paramForm.controls['batch_id'].setValue(null);
    this.paramForm.controls['batch_name'].setValue(null);
  }

  onChangeBatch(item): void {
    this.paramForm.controls['batch_id'].setValue(item ? item.batch_id : null);
    this.paramForm.controls['batch_name'].setValue(item ? item.batch_name : null);

    // Batch is the last parameter, so the grid opens as soon as one is picked (no Add Candidates click).
    if (item) {
      this.openUploadGrid();
    }
  }

  closeModal(): void {
    this.modal.dismissAll();
    this.close.emit(true);
  }

  initModal(): void {
    this.modalRef = this.modal.open(this.modalUploadExternal, {
      size: 'xl',
      centered: true,
      backdrop: 'static',
      keyboard: false,
    });
  }

  /** Opens the RevoGrid upload. Called when a batch is selected. */
  openUploadGrid(): void {
    const uploadParams = {
      tenant_uuid: this.tenantUuid,
      school_location_id: this.paramForm.controls['school_location_id'].value,
      school_level_id: this.paramForm.controls['school_level_id'].value,
      batch_id: this.paramForm.controls['batch_id'].value,
      batch_name: this.paramForm.controls['batch_name'].value,
      permission_admission_admin_registration: this.auth.userPermission[PERMISSION_ADMISSION_ADMIN_REGISTRATION],
    };

    // Close the batch picker first; the grid opens as its own modal.
    this.closeModal();

    const gridModal = this.modal.open(AdmissionCandidateUploadGridComponent, {
      size: 'xl',
      centered: true,
      backdrop: 'static',
      keyboard: false,
      windowClass: 'candidate-upload-grid-modal',
    });
    gridModal.componentInstance.uploadParams = uploadParams;
    gridModal.result.then(
      (saved) => {
        if (saved) {
          this.saved.emit(true);
        }
      },
      () => {},
    );
  }

  /**
   * Luckysheet upload (candidate-new.html). Its "Add Candidates" button is commented out in the template
   * because the RevoGrid now opens on batch select; uncomment the button to use this again.
   */
  onUploadExternal(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }

    this.subscription = this.auth.getToken().subscribe(async (res) => {
      const data = {
        token: res,
        token_monolith: await this.auth.getTokenMonolith(),
        tenant_uuid: this.tenantUuid,
        school_location_id: this.paramForm.controls['school_location_id'].value,
        school_level_id: this.paramForm.controls['school_level_id'].value,
        batch_id: this.paramForm.controls['batch_id'].value,
        batch_name: this.paramForm.controls['batch_name'].value,
        back_url: window.location.href,
        permission_admission_admin_registration: this.auth.userPermission[PERMISSION_ADMISSION_ADMIN_REGISTRATION],
      };

      const searchParams = new URLSearchParams(data);

      // window.open(`http://localhost:3001/candidate-new.html?${searchParams.toString()}`, '_blank');
      window.open(`${environment.spreadsheets.url}/candidate-new.html?${searchParams.toString()}`, '_blank');
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.open && changes.open.currentValue) {
      this.initModal();
    }
  }
}
