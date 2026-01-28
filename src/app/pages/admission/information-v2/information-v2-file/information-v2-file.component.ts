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
import { AdmissionService } from '../../../../@core/api/admission.service';
import { FileService } from '../../../../@core/utils/file.service';
import { code } from '../../../../@core/data/code';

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

  // Agreement modal properties
  candidateId = null;
  openAgreementModal: boolean = false;
  currentAgreements: any[] = [];
  currentStepName: string = '';
  agreementSteps: any[] = [];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private admissionService: AdmissionService,
    private fileService: FileService,
    private toastr: NbToastrService,
    private translate: TranslateService,
    private ref: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.candidate || this.candidate || changes.currentStep) {
      if (this.currentStep === 'Files') {
        this.candidateId = this.candidate.candidate.candidate_id;
        this.processAgreementSteps();
        this.getFiles();
      }
    }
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

  onDeleteFile(filesId: number): void {
    if (this.subscription.delete) {
      this.subscription.delete.unsubscribe();
    }

    this.loading.delete[filesId] = true;
    this.subscription.delete = this.admissionService
      .deleteCandidateFile(this.candidate.candidate.candidate_id, filesId)
      .subscribe(
        (res) => {
          if (res.status) {
            const index = this.staffs.findIndex((staff) => +staff.files_id === filesId);
            this.staffs.splice(index, 1);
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
                { duration: 7000 },
              );
            });
        } else if (reason === 'type') {
          const fileExtension = file.name.substring(file.name.lastIndexOf('.')).toLowerCase();
          this.translate.get(['main.invalid_file_format', 'main.file_format_not_allowed']).subscribe((translations) => {
            this.toastr.warning(
              `${translations['main.file_format_not_allowed']} "${file.name}" (${fileExtension}). Format: .jpg, .jpeg, .png, .pdf, .doc, .docx`,
              translations['main.invalid_file_format'],
              { duration: 7000 },
            );
          });
        } else {
          this.translate.get(['main.invalid_file', 'main.file_does_not_meet_criteria']).subscribe((translations) => {
            this.toastr.warning(
              `${translations['main.file_does_not_meet_criteria']} "${file.name}". Max 2MB, format: .jpg, .jpeg, .png, .pdf, .doc, .docx`,
              translations['main.invalid_file'],
              { duration: 7000 },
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
      this.files.push(...files.addedFiles);
      this.addedFiles.splice(0, this.addedFiles.length);
      for (const file of files.addedFiles) {
        this.addedFiles.push({
          candidate_pathfile: {
            name: file.name,
            type: file.type,
          },
          is_uploaded_by_staff: false,
          staff_id: null,
        });
      }
    }

    if (this.addedFiles.length === 0) {
      return;
    }

    setTimeout(() => {
      this.ref.detectChanges();

      if (this.subscription.upload) {
        this.subscription.upload.unsubscribe();
      }

      let toast: NbToastRef | null = null;
      if (this.addedFiles.length > 0) {
        toast = this.toastr.info(code.info.running_in_background, 'Uploading Candidate Files', {
          destroyByClick: false,
          duration: 0,
          icon: 'square',
          toastClass: 'bg-none',
          hasIcon: true,
        });
      }

      this.loading.upload = true;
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
                this.getFiles();
                this.ref.detectChanges();
              }
            } else {
              this.toastr.danger(res.message, code.error.error);
            }

            toast.close();
            this.loading.upload = false;
            this.ref.detectChanges();
          },
          (err) => {
            toast.close();
            this.toastr.danger(code.error.internal_server_error, code.error.error);
            this.loading.upload = false;
            this.ref.detectChanges();
          },
        );
    }, 1000);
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
