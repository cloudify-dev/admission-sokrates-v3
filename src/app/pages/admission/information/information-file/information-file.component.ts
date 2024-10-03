import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Input,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastRef, NbToastrService} from '@nebular/theme';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { FileService } from '../../../../@core/utils/file.service';
import {code} from '../../../../@core/data/code';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'skr-information-file',
  templateUrl: './information-file.component.html',
  styleUrls: ['./information-file.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InformationFileComponent implements OnInit, OnChanges {

  @Input() candidate = null;
  @Input() currentStep = null;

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
  documentTypes: string[] = [];


  files = [];
  addedFiles = [];
  imgUrl = [];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private admissionService: AdmissionService,
    private fileService: FileService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private modalService: NgbModal
  ) { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes.candidate
      || this.candidate
      || changes.currentStep
    ) {
      if (this.currentStep === 'Files') {
        this.getFiles();
        this.getFolderFiles();
      }
    }
  }

  getFiles(): void {
    if (this.subscription.list) {
      this.subscription.list.unsubscribe();
    }

    this.loading.list = true;
    this.subscription.list =
      this
        .admissionService
        .candidateFiles(this.candidate.candidate.candidate_id)
        .subscribe(res => {
          if (res.status) {
            this.data = res.data;
            this.myFiles = this.data.my_files;
            this.staffs = this.data.staffs;
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.list = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.list = false;
          this.ref.detectChanges();
        });
  }

  getFolderFiles(): void {
    this.subscription.list =
    this
      .admissionService
      .candidatesFolderList()
      .subscribe(res => {
        if (res.status) {
          this.data = res.data;

          this.documentTypes = res.data;

          if(res.data){
          this.documentTypes = res.data.map(folder => 
            folder.toLowerCase() === 'others' ? 'Other Files' : folder
          );
        }

          if (this.documentTypes.length === 0) {
            this.documentTypes.push('Other Files');
          }

        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.list = false;
        this.ref.detectChanges();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.list = false;
        this.ref.detectChanges();
      });

  }

  onDeleteFile(filesId: number): void {
    if (this.subscription.delete) {
      this.subscription.delete.unsubscribe();
    }

    this.loading.delete[filesId] = true;
    this.subscription.delete =
      this
        .admissionService
        .deleteCandidateFile(
          this.candidate.candidate.candidate_id,
          filesId,
        )
        .subscribe(res => {
          if (res.status) {
            const index = this.staffs.findIndex(staff => +staff.files_id === filesId);
            this.staffs.splice(index, 1);
            this.toastr.success(code.success.data_deleted, code.success.success);
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.delete[filesId] = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.delete[filesId] = false;
          this.ref.detectChanges();
        });
  }

  onFilesAdded(files, tipe_data) {
    this.files.push(...files.addedFiles);
    console.log(this.files, 'files');
    this.addedFiles.splice(0, this.addedFiles.length);
    for (const file of files.addedFiles) {
      this.addedFiles.push({
        candidate_pathfile: {
          name: file.name,
          type: file.type,
        },
        tipe_data: tipe_data,
        is_uploaded_by_staff: false,
        staff_id: null,
      });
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
      this.subscription.upload =
        this
          .admissionService
          .uploadCandidateFiles(
            this.candidate.candidate.candidate_id, {
            candidate_id: this.candidate.candidate.candidate_id,
            files: this.addedFiles,
            })
          .subscribe(async res => {
            if (res.status) {
              let isError = false;
              let index = 0;
              for (const item of res.data) {
                try {
                  const trimmedUrl = this.trimSignedUrl(item.s3.signed_url);
                  await this.fileService
                    .uploadFile(
                      item.s3,
                      this.files[index],
                    )
                    .toPromise();
                    this.files[index].url = trimmedUrl;
                    this.imgUrl[tipe_data] = trimmedUrl;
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
            this.loading.upload = false;
            this.ref.detectChanges();
          }, err => {
            this.toastr.danger(code.error.internal_server_error, code.error.error);
            this.loading.upload = false;
            this.ref.detectChanges();
          });
    }, 1000);
  }

  candidateUpload(toast: NbToastRef, s3: any): void {
    this.fileService.uploadFile(s3, this.addedFiles)
      .subscribe(res => {

        this.toastr.success(code.success.file_upload_succeed, 'Candidate Files', {
          destroyByClick: true,
          duration: 2000,
          icon: 'checkmark-circle-outline',
        });

        toast.close();

        this.ref.detectChanges();
      }, err => {

        this.toastr.danger(code.error.file_upload_error, 'Candidate Files', {
          destroyByClick: true,
          duration: 2000,
          icon: 'close-circle-outline',
        });

        toast.close();
        this.ref.detectChanges();
      });
  }

  onRemove(event) {
    this.files.splice(this.files.indexOf(event), 1);
  }

  getFileName(url: string): string {
    return url.split('/').pop() || '';
  }

  trimSignedUrl(url: string): string {
    return url.split('?')[0];
  }

  isImage(url: string): boolean {
    return url.match(/\.(jpeg|jpg|gif|png)$/) != null;
  }

  isPdf(url: string): boolean {
    return url.match(/\.pdf$/) != null;
  }


}
