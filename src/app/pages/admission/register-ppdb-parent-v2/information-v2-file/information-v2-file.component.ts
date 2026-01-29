import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Input,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NbToastRef, NbToastrService } from '@nebular/theme';
import { TranslateService } from '@ngx-translate/core';
import swal from 'sweetalert2';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { FileService } from '../../../../@core/utils/file.service';
import { code } from '../../../../@core/data/code';
import { AuthService } from '../../../../@core/api/auth.service';

@Component({
  selector: 'skr-information-v2-file',
  templateUrl: './information-v2-file.component.html',
  styleUrls: ['./information-v2-file.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InformationV2FileComponent implements OnInit, OnChanges {
  @Input() candidate = null;
  @Input() currentStep = null;
  @Input() agreementStepsAll = {};

  subscription = {
    me: null,
    upload: null,
    list: null,
    delete: null,
  };

  loading = {
    me: false,
    upload: false,
    list: false,
    delete: {},
  };

  data = null;

  myFiles = [];
  staffs = [];

  files = [];
  addedFiles = [];
  pendingFiles = [];
  roles = null;
  currentUserUuid = null;

  // Agreement modal properties
  candidateId = null;
  openAgreementModal: boolean = false;
  currentAgreements: any[] = [];
  currentStepName: string = '';
  agreementSteps: any[] = [];

  constructor(
    private admissionService: AdmissionService,
    private fileService: FileService,
    private toastr: NbToastrService,
    private translate: TranslateService,
    private ref: ChangeDetectorRef,
    private authService: AuthService,
  ) {}

  ngOnInit(): void {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.candidate || this.candidate || changes.currentStep) {
      if (this.currentStep === 'Files') {
        this.candidateId = this.candidate.candidate.candidate_id;
        this.processAgreementSteps();
        this.getFiles();
        this.check();
      }
    }
  }

  check(): void {
    this.authService.check('information-v2-file').subscribe(
      (res) => {
        if (res.status) {
          this.roles = res.data.roles;
          this.currentUserUuid = res.data.user_uuid;
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      },
    );
  }

  processAgreementSteps(): void {
    this.agreementSteps = [];
    if (this.agreementStepsAll) {
      Object.keys(this.agreementStepsAll).forEach((stepName) => {
        if (this.agreementStepsAll[stepName] && this.agreementStepsAll[stepName].length > 0) {
          this.agreementSteps.push({
            stepName: stepName,
            agreements: this.agreementStepsAll[stepName],
            totalAgreements: this.agreementStepsAll[stepName].length,
            signedAgreements: this.agreementStepsAll[stepName].filter((a: any) => a.is_signed).length,
          });
        }
      });
    }
    this.ref.detectChanges();
  }

  viewAgreements(step: any): void {
    this.currentStepName = step.stepName;
    this.currentAgreements = step.agreements;
    this.openAgreementModal = true;
    this.ref.detectChanges();
  }

  onAgreementClose(): void {
    this.openAgreementModal = false;
    this.ref.detectChanges();
  }

  onAllAgreementsConfirmed(): void {
    // Don't close modal automatically
    this.ref.detectChanges();
  }

  getTotalAgreementsCount(): number {
    return this.agreementSteps.reduce((total, step) => total + step.totalAgreements, 0);
  }

  getTotalSignedCount(): number {
    return this.agreementSteps.reduce((total, step) => total + step.signedAgreements, 0);
  }

  getTotalSignedStatus(): string {
    const total = this.getTotalAgreementsCount();
    const signed = this.getTotalSignedCount();
    return signed === total ? 'success' : 'warning';
  }

  getFiles(): void {
    if (this.subscription.list) {
      this.subscription.list.unsubscribe();
    }

    this.loading.list = true;
    this.subscription.list = this.admissionService.candidateFiles(this.candidate.candidate.candidate_id).subscribe(
      (res) => {
        if (res.status) {
          this.data = res.data;
          this.myFiles = this.data.my_files;
          this.staffs = this.data.staffs;
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.list = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.list = false;
        this.ref.detectChanges();
      },
    );
  }

  onDeleteFile(filesId: number, tag: string): void {
    if (this.subscription.delete) {
      this.subscription.delete.unsubscribe();
    }

    this.loading.delete[filesId] = true;
    this.subscription.delete = this.admissionService
      .deleteCandidateFile(this.candidate.candidate.candidate_id, filesId)
      .subscribe(
        (res) => {
          if (res.status) {
            if (tag === 'staff') {
              const index = this.staffs.findIndex((staff) => +staff.files_id === filesId);
              this.staffs.splice(index, 1);
            } else {
              const index = this.myFiles.findIndex((file) => +file.files_id === filesId);
              this.myFiles.splice(index, 1);
            }

            this.toastr.success(code.success.data_deleted, code.success.success);
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.delete[filesId] = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.delete[filesId] = false;
          this.ref.detectChanges();
        },
      );
  }

  onFilesAdded(files) {
    // Tangani file yang ditolak oleh ngx-dropzone
    if (files.rejectedFiles && files.rejectedFiles.length > 0) {
      for (const rejectedFile of files.rejectedFiles) {
        const file = rejectedFile;
        const reason = rejectedFile.reason;

        // Cek alasan penolakan
        if (reason === 'size') {
          this.translate
            .get(['main.file_size_too_large', 'main.file_size_exceeds_maximum'])
            .subscribe((translations) => {
              this.toastr.warning(
                `${translations['main.file_size_exceeds_maximum']} "${file.name}" (${(file.size / 1000000).toFixed(
                  2,
                )}MB > 2MB)`,
                translations['main.file_size_too_large'],
                { duration: 9000 },
              );
            });
        } else if (reason === 'type') {
          const fileExtension = file.name.substring(file.name.lastIndexOf('.')).toLowerCase();
          this.translate.get(['main.invalid_file_format', 'main.file_format_not_allowed']).subscribe((translations) => {
            this.toastr.warning(
              `${translations['main.file_format_not_allowed']} "${file.name}" (${fileExtension}). Format: .jpg, .jpeg, .png, .pdf, .doc, .docx`,
              translations['main.invalid_file_format'],
              { duration: 9000 },
            );
          });
        } else {
          this.translate.get(['main.invalid_file', 'main.file_does_not_meet_criteria']).subscribe((translations) => {
            this.toastr.warning(
              `${translations['main.file_does_not_meet_criteria']} "${file.name}". Max 2MB, format: .jpg, .jpeg, .png, .pdf, .doc, .docx`,
              translations['main.invalid_file'],
              { duration: 9000 },
            );
          });
        }
      }

      // Jika tidak ada file yang diterima, batalkan proses
      if (!files.addedFiles || files.addedFiles.length === 0) {
        return;
      }
    }

    // Proses file yang valid (yang diterima oleh ngx-dropzone)
    if (files.addedFiles && files.addedFiles.length > 0) {
      for (const file of files.addedFiles) {
        // Hapus extension dari nama file untuk displayName
        const fileNameWithoutExt = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;

        this.pendingFiles.push({
          file: file,
          originalName: file.name,
          displayName: fileNameWithoutExt,
        });
      }

      this.ref.detectChanges();
    }
  }

  removeFile(index: number): void {
    this.pendingFiles.splice(index, 1);
    this.ref.detectChanges();
  }

  clearAllFiles(): void {
    this.translate
      .get(['main.confirmation', 'main.clear_all_files_confirm', 'main.yes', 'main.cancel'])
      .subscribe((translations) => {
        swal
          .fire({
            title: translations['main.confirmation'],
            text: translations['main.clear_all_files_confirm'],
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: translations['main.yes'],
            cancelButtonText: translations['main.cancel'],
            reverseButtons: true,
          })
          .then((result) => {
            if (result.isConfirmed) {
              this.pendingFiles = [];
              this.toastr.info('Semua file telah dihapus', 'Info');
              this.ref.detectChanges();
            }
          });
      });
  }

  uploadAllFiles(): void {
    if (this.pendingFiles.length === 0) {
      this.toastr.warning('Tidak ada file untuk diupload', 'Peringatan');
      return;
    }

    // Validasi nama file tidak boleh kosong
    const emptyNames = this.pendingFiles.filter((f) => !f.displayName || f.displayName.trim() === '');
    if (emptyNames.length > 0) {
      this.toastr.warning('Semua file harus memiliki nama', 'Peringatan');
      return;
    }

    // Tampilkan konfirmasi
    this.translate
      .get(['main.confirmation', 'main.confirm_upload_files', 'main.yes', 'main.cancel', 'main.files'])
      .subscribe((translations) => {
        const fileList = this.pendingFiles.map((f) => `• ${f.displayName}`).join('<br>');
        swal
          .fire({
            title: translations['main.confirmation'],
            html: `${translations['main.confirm_upload_files']}<br><br><strong>${translations['main.files']}:</strong><br>${fileList}`,
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: translations['main.yes'],
            cancelButtonText: translations['main.cancel'],
            reverseButtons: true,
          })
          .then((result) => {
            if (result.isConfirmed) {
              this.proceedWithUpload();
            }
          });
      });
  }

  proceedWithUpload(): void {
    // Siapkan data untuk upload
    this.files = [];
    this.addedFiles = [];

    for (const fileItem of this.pendingFiles) {
      this.files.push(fileItem.file);
      this.addedFiles.push({
        candidate_pathfile: {
          name: fileItem.file.name,
          type: fileItem.file.type,
        },
        file_name: fileItem.displayName,
        is_uploaded_by_staff: !this.roles.includes('ORANGTUA') && !this.roles.includes('CANDIDATE'),
        staff_id: null,
        staff_user_uuid:
          !this.roles.includes('ORANGTUA') && !this.roles.includes('CANDIDATE') ? this.currentUserUuid : null,
      });
    }

    let toast: NbToastRef | null = null;
    toast = this.toastr.info(code.info.running_in_background, 'Uploading Candidate Files', {
      destroyByClick: false,
      duration: 0,
      icon: 'square',
      toastClass: 'bg-none',
      hasIcon: true,
    });

    this.loading.upload = true;
    this.ref.detectChanges();

    if (this.subscription.upload) {
      this.subscription.upload.unsubscribe();
    }

    this.subscription.upload = this.admissionService
      .uploadCandidateFiles(this.candidate.candidate.candidate_id, {
        candidate_id: this.candidate.candidate.candidate_id,
        files: this.addedFiles,
      })
      .subscribe(
        async (res) => {
          if (res.status) {
            let isError = false;
            let index = 0;
            for (const item of res.data) {
              try {
                await this.fileService.uploadFile(item.s3, this.files[index]).toPromise();
              } catch (e) {
                isError = true;
                this.loading.upload = false;
                toast.close();
                this.toastr.danger(code.error.file_upload_error, code.error.error);
                break;
              }
              index++;
            }
            if (!isError) {
              this.toastr.success(code.success.file_upload_succeed, code.success.success);
              this.loading.upload = false;
              toast.close();
              this.files = [];
              this.addedFiles = [];
              this.pendingFiles = [];
              this.getFiles();
              this.ref.detectChanges();
            }
          } else {
            this.toastr.danger(res.message, code.error.error);
            toast.close();
            this.loading.upload = false;
            this.ref.detectChanges();
          }
        },
        (err) => {
          toast.close();
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.upload = false;
          this.ref.detectChanges();
        },
      );
  }

  candidateUpload(toast: NbToastRef, s3: any): void {
    this.fileService.uploadFile(s3, this.addedFiles).subscribe(
      (res) => {
        this.toastr.success(code.success.file_upload_succeed, 'Candidate Files', {
          destroyByClick: true,
          duration: 2000,
          icon: 'checkmark-circle-outline',
        });

        toast.close();

        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.file_upload_error, 'Candidate Files', {
          destroyByClick: true,
          duration: 2000,
          icon: 'close-circle-outline',
        });

        toast.close();
        this.ref.detectChanges();
      },
    );
  }

  onRemove(event) {
    this.files.splice(this.files.indexOf(event), 1);
  }
}
