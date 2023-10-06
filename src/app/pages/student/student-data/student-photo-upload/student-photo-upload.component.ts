import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {StudentDataService} from '../../../../@core/api/student-data.service';
import {code} from '../../../../@core/data/code';
import {FileService} from '../../../../@core/utils/file.service';


interface PreviewModel {
  student_id: number;
  student_name: string;
  nis: string;
  file: File;
  file_cropped: File;
  size?: string;
  preview?: any;
}

@Component({
  selector: 'skr-student-photo-upload',
  templateUrl: './student-photo-upload.component.html',
  styleUrls: ['./student-photo-upload.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentPhotoUploadComponent implements OnInit {

  form = new FormGroup({
    'school_location_id': new FormControl(null, Validators.required),
  });

  files: File[] = [];

  previewMode = false;
  previews: Array<PreviewModel> = [];

  loading = {
    preview: false,
    upload: false,
  };

  constructor(
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private studentDataService: StudentDataService,
    private fileService: FileService,
  ) {
  }

  ngOnInit(): void {
  }

  onChangeSchoolLocation($event) {
    this.form.controls['school_location_id'].setValue($event ? $event.school_location_id : null);
  }

  onFilesAdded(event) {
    this.files.push(...event.addedFiles);

    setTimeout(() => {
      this.ref.detectChanges();
    }, 1000);
  }

  onRemove(event) {
    this.files.splice(this.files.indexOf(event), 1);
  }

  onCancelPreviewMode() {
    this.previews = [];
    this.previewMode = false;
    this.files = [];
    this.loading.preview = false;

    this.ref.detectChanges();
  }

  onEnterPreviewMode() {
    this.previewMode = false;
    this.loading.preview = true;

    this.ref.detectChanges();
    this.ref.detach();

    this.previews = [];

    const students = [];
    const files = this.files;
    for (let i = 0; i < files.length; i++) {
      students.push(files[i].name.replace(/\.[^/.]+$/, ''));
    }

    this.studentDataService.photoUploadPreview({
      school_location_id: this.form.controls['school_location_id'].value,
      students: students,
    })
      .subscribe(res => {
          if (res.status) {
            this.previews = res.data as Array<any>;

            this.previews.forEach(preview => {
              for (let i = 0; i < files.length; i++) {
                if (files[i].name.replace(/\.[^/.]+$/, '') === preview.nis) {
                  preview.file = files[i];
                  preview.size = this.humanFileSize(files[i].size);
                }
              }
            });

            this.loading.preview = false;
            this.previewMode = true;
          } else {
            this.loading.preview = false;
            this.toastr.danger(res.message, code.error.error);
          }

          this.ref.reattach();
          this.ref.detectChanges();
        },
        err => {
          this.ref.reattach();
          this.ref.detectChanges();
          this.toastr.danger(err.message ?? code.error.internal_server_error, code.error.error);
          this.loading.preview = false;
        });
  }

  humanFileSize(bytes, si = true) {
    const thresh = si ? 1000 : 1024;
    if (Math.abs(bytes) < thresh) {
      return bytes + ' B';
    }
    const units = si
      ? ['kB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']
      : ['KiB', 'MiB', 'GiB', 'TiB', 'PiB', 'EiB', 'ZiB', 'YiB'];
    let u = -1;
    do {
      bytes /= thresh;
      ++u;
    } while (Math.abs(bytes) >= thresh && u < units.length - 1);
    return bytes.toFixed(1) + ' ' + units[u];
  }

  imageCropped(idx, event) {
    this.previews[idx].file_cropped = this.dataURLtoFile(event.base64, this.previews[idx].file.name);
  }

  dataURLtoFile(dataurl, filename) {
    const arr = dataurl.split(',');
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new File([u8arr], filename, {type: mime});
  }

  onSubmit() {
    if (this.loading.upload) {
      return;
    }

    this.loading.upload = true;
    this.ref.detectChanges();

    this.studentDataService.photoUploadSubmit({
      students: this.previews
        .map(i => {
          return {
            student_id: i.student_id,
            file: {
              name: 'student_image.png',
              type: 'image/png',
            },
          };
        }),
    })
      .subscribe(async res => {
        if (res.status) {

          // do upload
          const toast = this.toastr.info(code.info.running_in_background, 'Uploading Student Photos', {
            destroyByClick: false,
            duration: 0,
            icon: 'square',
            toastClass: 'bg-none',
            hasIcon: true,
          });

          let isError = false;
          for (const item of res.data) {

            try {
              await this.fileService
                .uploadFile(
                  item.s3,
                  this.previews.find(i => i.student_id === item.student_id).file_cropped,
                )
                .toPromise();
            } catch (e) {
              isError = true;
              this.loading.upload = false;
              toast.close();
              this.toastr.danger(code.error.file_upload_error, code.error.error);
              break;
            }
          }

          if (!isError) {

            this.toastr.success(code.success.file_upload_succeed, code.success.success);
            this.loading.upload = false;
            toast.close();
            this.ref.detectChanges();
            this.onCancel();
          }

        } else {
          this.loading.upload = false;
          this.toastr.danger(res.message, code.error.error);
          this.ref.detectChanges();
        }
      }, err => {
        this.loading.upload = false;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      });
  }

  onCancel() {
    this.router.navigate(['../'], {relativeTo: this.route});
  }
}
