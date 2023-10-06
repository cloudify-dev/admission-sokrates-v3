import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbDialogService, NbToastRef, NbToastrService } from '@nebular/theme';
import { PersonnelService } from '../../../../../../@core/api/personnel.service';
import { validationFileExtension } from '../../../../../../@core/data/file';
import Swal from 'sweetalert2';
import { FileService } from '../../../../../../@core/utils/file.service';
import { code } from '../../../../../../@core/data/code';
import { S3Model } from '../../../../../../@core/data/s3';

@Component({
  selector: 'skr-edit-additional-data-templates',
  templateUrl: './edit-additional-data-templates.component.html',
  styleUrls: ['./edit-additional-data-templates.component.scss'],
})
export class EditAdditionalDataTemplatesComponent implements OnInit {
  error = null;

  personnelAdditionalData: FormArray;
  disabled: boolean;
  isLoading: boolean;
  id: number;
  fileAttachment = null;
  fileUpload = false;

  periodFrom = null;
  periodTo = null;

  constructor(
    private fb: FormBuilder,
    private personnelService: PersonnelService,
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private dialogService: NbDialogService,
    private toastr: NbToastrService,
    private fileService: FileService,
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.personnelAdditionalData = this.fb.array([]);
    this.isLoading = false;
    this.getAdditionalDataDetails();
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
          this.personnelAdditionalData.controls[index].get('attachment').setValue({
            name: fileItem.name,
            type: fileItem.type,
          });
          this.fileAttachment = fileItem;
          this.ref.detectChanges();
        });
        this.fileUpload = true;
      };
    }
  }

  getAdditionalDataDetails() {
    this.personnelAdditionalData = this.fb.array([]);
    this.personnelService.getAdditionalData(this.id).subscribe(
      (response) => {
        const additionalDataList = response.data;
        additionalDataList.forEach((element) => {
          const additionalData = this.fb.group({
            additional_data_name: element.additional_data_name,
            date: element.date,
            notes: element.notes,
            attachment: element.attachment,
            staff_additional_data_id: element.staff_additional_data_id,
          });
          this.personnelAdditionalData.push(additionalData);
        });
        this.ref.detectChanges();
      },
      (error) => {
        this.toastr.danger(' Cannot access server endpoint!', 'Connection Error');
      },
    );
  }

  onDelete(item: any) {
    this.personnelService.deleteAdditionalData(item, this.id).subscribe(
      (response) => {
        if (response.status) {
          this.toastr.success(' deleted', 'Success');
          this.getAdditionalDataDetails();
          this.onCancel();
        } else {
          this.toastr.warning(response.message, 'Error');
        }
      },
      (error) => {
        this.toastr.danger(' Cannot access server endpoint!', 'Connection Error');
      },
    );
  }

  onSubmit(value) {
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

    this.personnelService.updateAdditionalData(value, this.id).subscribe(
      (response) => {
        if (response.status) {
          if (toast) {
            this.attachmentUpload(toast, response.data.s3, this.fileAttachment);
          }

          this.toastr.success(' saved', 'Success');
          this.getAdditionalDataDetails();
          this.ref.detectChanges();
          this.onCancel();
        } else {
          this.toastr.warning(response.message, 'Error');
        }
      },
      (error) => {
        this.toastr.danger(' Cannot access server endpoint!', 'Connection Error');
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

  onCancel() {
    this.router.navigate([`../../${this.id}/profile`], { relativeTo: this.route });
  }
}
