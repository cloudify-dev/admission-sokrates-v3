import { ChangeDetectorRef, Component, OnInit, TemplateRef } from '@angular/core';
import { FormArray, FormControl, FormGroup, FormGroupDirective, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbDialogService, NbPosition, NbToastRef, NbToastrService } from '@nebular/theme';
import { PersonnelService } from '../../../../../../@core/api/personnel.service';
import { AuthService } from '../../../../../../@core/api/auth.service';
import { validationFileExtension } from '../../../../../../@core/data/file';
import Swal from 'sweetalert2';
import { FileService } from '../../../../../../@core/utils/file.service';
import { code } from '../../../../../../@core/data/code';
import { S3Model } from '../../../../../../@core/data/s3';

@Component({
  selector: 'skr-add-additional-data-templates',
  templateUrl: './add-additional-data-templates.component.html',
  styleUrls: ['./add-additional-data-templates.component.scss'],
})
export class AddAdditionalDataTemplatesComponent implements OnInit {
  error = null;

  additionalData: FormArray;
  lengthOfAdditionalDataForm = 0;
  disabled: boolean;
  isLoading: boolean;
  disabledMinus: boolean;
  id: number;

  nbPosition = NbPosition;

  fileUpload = false;
  additionalDataAttachment = [];

  constructor(
    private personnelService: PersonnelService,
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private dialogService: NbDialogService,
    private toastr: NbToastrService,
    private authService: AuthService,
    private fileService: FileService,
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    if (this.id === 0) {
      this.authService.getUser().subscribe((response: any) => {
        this.id = response.staff_id;
      });
    }
    this.disabledMinus = true;
    this.additionalData = new FormArray([]);
    this.isLoading = false;
  }

  popData(lastIndex) {
    if (this.additionalData.length > 0) {
      this.disabledMinus = false;
      this.lengthOfAdditionalDataForm--;
      this.additionalData.removeAt(parseInt(lastIndex, null) - 1);
      this.lengthOfAdditionalDataForm = this.additionalData.length;
    }
    if (this.additionalData.length === 0) this.disabledMinus = true;
    this.disabled = false;
  }

  pushData() {
    this.lengthOfAdditionalDataForm++;
    if (this.lengthOfAdditionalDataForm > 0) this.disabledMinus = false;
    if (this.lengthOfAdditionalDataForm === 5) {
      this.disabled = true;
    }

    this.additionalData.push(this.additionalDataForm());
    this.lengthOfAdditionalDataForm = this.additionalData.length;
  }

  additionalDataForm(): FormGroup {
    return new FormGroup({
      additional_data_name: new FormControl(null, Validators.required),
      date: new FormControl(null),
      notes: new FormControl(null),
      attachment: new FormControl(null),
    });
  }

  async fileChangeEvent(event, index) {
    if (!event.target.files || event.target.files.length === 0) {
      return;
    }

    const fileArray = [];

    for (let i = 0; i < event.target.files.length; i++) {
      const isFileTypeWrong = await validationFileExtension(event.target.files[i], [
        'image/jpg',
        'image/jpeg',
        'image/png',
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'application/vnd.ms-powerpoint',
        'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      ]);

      if (isFileTypeWrong) {
        Swal.fire({
          icon: 'error',
          title: 'Invalid file format !',
          text: 'Allowed format files: .jpg, .jpeg, .png, .pdf, .xls, .xlsx, .doc, .docx, .ppt, .pptx',
          confirmButtonText: 'OK',
        });
        return;
      }

      const filename = event.target.files[i].name;
      const filesize = event.target.files[i].size;
      const filetype = event.target.files[i].type;

      if (filesize > 5000000) {
        Swal.fire({
          icon: 'error',
          title: 'File is too large !',
          text: 'Maximum file size is 5 MB',
          confirmButtonText: 'OK',
        });
        return;
      }

      const reader = new FileReader();
      let file = null;
      reader.readAsDataURL(event.target.files[i]);
      reader.onload = (_event) => {
        file = reader.result;
        this.fileService.urlToFile(file, filename, filetype).then((_file) => {
          const fileItem: any = _file;
          this.additionalData.controls[index].get('attachment').setValue({
            name: fileItem.name,
            type: fileItem.type,
          });
          fileArray.push(fileItem);
          this.ref.detectChanges();
        });
        this.fileUpload = true;
      };
    }
    this.additionalDataAttachment = fileArray;
  }

  onCancel() {
    this.router.navigate([`../../${this.id}/profile`], { relativeTo: this.route });
  }

  onSubmit(additionalDataForm: FormGroupDirective) {
    let toast: NbToastRef | null = null;

    if (this.fileUpload) {
      toast = this.toastr.info(code.info.running_in_background, 'Uploading Attachment File', {
        destroyByClick: false,
        duration: 0,
        icon: 'square',
        toastClass: 'bg-none',
        hasIcon: true,
      });
    }

    this.personnelService.addAdditionalData(this.id, this.additionalData.value).subscribe(
      (response: any) => {
        if (response.status) {
          this.toastr.success(' additional data successfully added', 'Saved');

          if (toast) {
            let index = 0;
            for (const data of response.data) {
              this.attachmentUpload(toast, data.s3, this.additionalDataAttachment[index]);
              index++;
            }
          }

          this.onCancel();
        } else {
          this.toastr.danger(response.message, 'Error');
        }
      },
      (err) => {
        this.toastr.danger('Internal Server Error', 'Error');
      },
    );
  }

  attachmentUpload(toast: NbToastRef, s3: S3Model, file: File) {
    this.fileService.uploadFile(s3, file).subscribe(
      (res) => {
        this.toastr.success(code.success.file_upload_succeed, 'Attachment File', {
          destroyByClick: true,
          duration: 2000,
          icon: 'checkmark-circle-outline',
        });

        toast.close();

        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.file_upload_error, 'Attachment File', {
          destroyByClick: true,
          duration: 2000,
          icon: 'close-circle-outline',
        });

        toast.close();

        this.ref.detectChanges();
      },
    );
  }
}
