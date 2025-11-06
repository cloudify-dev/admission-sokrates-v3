import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators, FormArray } from '@angular/forms';
import { NbMenuService, NbToastRef, NbToastrService } from '@nebular/theme';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../../@core/api/auth.service';
import { debounceTime, filter, map } from 'rxjs/operators';
import { PagedData, PageInfo, PageParam } from '../../../../@core/data/page';
import { SortDirection, SortType } from '@swimlane/ngx-datatable';
import { Observable } from 'rxjs';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { code } from '../../../../@core/data/code';
import { AdmissionCandidateModel } from '../../../../@core/data/admission-candidate';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FileService } from '../../../../@core/utils/file.service';
import {
  PERMISSION_WAITING_LIST_VIEW,
  PERMISSION_WAITING_LIST_EDIT,
  PERMISSION_WAITING_LIST_ADD,
  PERMISSION_WAITING_LIST_DELETE,
  PERMISSION_ADMISSION_CANDIDATE_EXPORT,
} from '../../../../@core/data/permissions';
import { TranslateService } from '@ngx-translate/core';
import Swal from 'sweetalert2';

@Component({
  selector: 'skr-re-register-candidate-list-add',
  templateUrl: './re-register-candidate-list-add.component.html',
  styleUrls: ['./re-register-candidate-list-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      button {
        display: inline-flex;
        align-items: center;
      }
      button ng-icon {
        font-size: 1.2em;
        margin-right: 0.5rem;
      }
    `,
  ],
})
export class ReRegisterCandidateListAddComponent implements OnInit, OnChanges {
  constructor(
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private fb: FormBuilder,
    private translate: TranslateService,
    public authService: AuthService,
    private admissionService: AdmissionService,
  ) {}

  error = null;
  internalForm: FormGroup;
  candidateList = [];
  item = null;
  selected = [];
  students = [];
  destinations = [];
  loading = false;
  submitLoading = false;

  ngOnInit(): void {
    this.loading = false;
    this.submitLoading = false;
    this.initInternalForm();
  }

  initInternalForm(): void {
    this.internalForm = new FormGroup({
      academic_year: new FormControl(null, Validators.required),
      school_level_id: new FormControl(null, Validators.required),
      school_level_id_target: new FormControl(null, Validators.required),
      school_location_id: new FormControl(null, Validators.required),
      school_location_id_target: new FormControl(null, Validators.required),
      batch_id: new FormControl(null, Validators.required),
      batch_id_target: new FormControl(null, Validators.required),
    });
    this.ref.detectChanges();
  }

  ngOnChanges(changes: SimpleChanges): void {}

  onSubmit(): void {
    this.translate
      .get([
        'other.menu_admission.waiting_list.add.add_candidate_confirm_title',
        'other.menu_admission.waiting_list.add.add_candidate_confirm_text',
        'other.menu_admission.waiting_list.add.yes',
        'other.menu_admission.waiting_list.add.cancel',
        'other.menu_admission.waiting_list.add.add_candidate_success_title',
        'other.menu_admission.waiting_list.add.add_candidate_success_text',
        'other.menu_admission.waiting_list.add.add_candidate_error_title',
        'other.menu_admission.waiting_list.add.error_text',
        'other.menu_admission.waiting_list.add.error',
      ])
      .subscribe((translations) => {
        Swal.fire({
          title: translations['other.menu_admission.waiting_list.add.add_candidate_confirm_title'],
          text: translations['other.menu_admission.waiting_list.add.add_candidate_confirm_text'],
          icon: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#3085d6',
          cancelButtonColor: '#d33',
          confirmButtonText: translations['other.menu_admission.waiting_list.add.yes'],
          cancelButtonText: translations['other.menu_admission.waiting_list.add.cancel'],
        }).then((result) => {
          if (result.isConfirmed) {
            // this.postponeCandidate();
            this.reRegisterCandidate();
          }
        });
      });
  }

  onChangeAcademicYear(item: any): void {
    this.candidateList = [];
    this.internalForm.controls['academic_year'].markAsTouched();
    this.internalForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);
    this.internalForm.controls['school_location_id'].setValue(null);
    this.internalForm.controls['school_level_id'].setValue(null);
    this.internalForm.controls['batch_id'].setValue(null);
    this.item = null;

    this.ref.detectChanges();
  }

  onChangeSchoolLevelAndLocation(item: any): void {
    this.candidateList = [];
    this.internalForm.controls['school_location_id'].markAsTouched();
    this.internalForm.controls['school_location_id'].setValue(item ? +item.school_location_id : null);

    this.internalForm.controls['school_level_id'].markAsTouched();
    this.internalForm.controls['school_level_id'].setValue(item ? +item.school_level_id : null);

    this.destinations = [];
    this.students = [];
    this.selected = [];
    this.item = null;

    this.ref.detectChanges();
  }

  onChangeSchoolLevelAndLocationTarget(item: any): void {
    this.internalForm.controls['school_level_id_target'].markAsTouched();
    this.internalForm.controls['school_level_id_target'].setValue(item ? +item.school_level_id : null);

    this.internalForm.controls['school_location_id_target'].markAsTouched();
    this.internalForm.controls['school_location_id_target'].setValue(item ? +item.school_location_id : null);

    this.destinations = [];
    this.students = [];
    this.selected = [];
    this.item = null;

    this.ref.detectChanges();
  }

  onChangeBatch(item: any): void {
    this.internalForm.controls['batch_id'].setValue(item ? +item.batch_id : null);
    this.loading = true;
    this.candidateList = [];
    this.ref.detectChanges();
    this.admissionService.getListReRegisterCandidate(this.internalForm.value).subscribe(
      (res: any) => {
        if (res.status) {
          this.candidateList = (res.data || []).map((candidate) => ({
            ...candidate,
            formatted_status: this.formatStatus(candidate.current_status),
          }));
        } else {
          this.toastr.danger(res.message, code.error.error);
          this.candidateList = [];
        }
        this.loading = false;
        this.ref.detectChanges();
      },
      (error) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading = false;
        this.ref.detectChanges();
      },
    );
  }
  private formatStatus(status: string): string {
    if (!status) return '';
    return status
      .split('_')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  }

  // postponeCandidate(): void {
  //   this.submitLoading = true;
  //   this.ref.detectChanges();
  //   try {
  //     const submittedData = {
  //       candidate_ids: this.candidateList
  //         .filter((candidate) => candidate.selected === true)
  //         .map((candidate) => candidate.candidate_id),
  //       filters: this.internalForm.value,
  //       action: 're-register',
  //       is_step_restart: true,
  //       v2: true, // paksa true untuk sekarang, karena yang finance v2 sudah jalan
  //     };
  //     this.admissionService.postponeCandidate(submittedData).subscribe(
  //       (res: any) => {
  //         if (res.status) {
  //           this.toastr.success(res.message, code.success.success);
  //           this.submitLoading = false;
  //           this.ref.detectChanges();

  //           this.router.navigate(['/pages/admission/re-register-candidate']);
  //         } else {
  //           this.toastr.danger(res.message, code.error.error);
  //           this.submitLoading = false;
  //           this.ref.detectChanges();
  //         }
  //       },
  //       (error) => {
  //         this.toastr.danger(code.error.internal_server_error, code.error.error);
  //         this.submitLoading = false;
  //         this.ref.detectChanges();
  //       },
  //     );
  //   } catch (error) {
  //     this.toastr.danger(code.error.internal_server_error, code.error.error);
  //     this.submitLoading = false;
  //     this.ref.detectChanges();
  //   }
  // }

  reRegisterCandidate(): void {
    this.submitLoading = true;
    this.ref.detectChanges();
    try {
      const submittedData = {
        candidate_ids: this.candidateList
          .filter((candidate) => candidate.selected === true)
          .map((candidate) => candidate.candidate_id),
        filters: this.internalForm.value,
      };

      this.admissionService.reRegisterCandidates(submittedData).subscribe(
        (res: any) => {
          if (res.status) {
            this.toastr.success(res.message, code.success.success);
            this.submitLoading = false;
            this.ref.detectChanges();

            this.router.navigate(['/pages/admission/re-register-candidate']);
          } else {
            this.toastr.danger(res.message, code.error.error);
            this.submitLoading = false;
            this.ref.detectChanges();
          }
        },
        (error) => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.submitLoading = false;
          this.ref.detectChanges();
        },
      );
    } catch (error) {
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.submitLoading = false;
      this.ref.detectChanges();
    }
  }

  onChangeBatchTarget(item: any): void {
    this.internalForm.controls['batch_id_target'].setValue(item ? +item.batch_id : null);
  }

  get isSubmitButtonEnabled(): boolean {
    const batchTargetControl = this.internalForm.get('batch_id_target');
    const batchTargetSelected = batchTargetControl?.value != null;
    const atLeastOneCandidateSelected = this.candidateList.some((candidate) => candidate.selected);
    return batchTargetSelected && atLeastOneCandidateSelected && !this.submitLoading;
  }
}
