import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  TemplateRef,
} from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormGroupDirective, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbDialogService, NbPosition, NbToastRef, NbToastrService } from '@nebular/theme';
import { AuthService } from '../../../../../../@core/api/auth.service';
import { PersonnelService } from '../../../../../../@core/api/personnel.service';
import { PersonnelFormGroup, PersonnelModel } from '../../../../../../@core/data/personnel';
import { FileService } from '../../../../../../@core/utils/file.service';
import { S3Model } from '../../../../../../@core/data/s3';

import { ImageCroppedEvent } from 'ngx-image-cropper/lib/interfaces';
import { code } from '../../../../../../@core/data/code';
import { digitalSignatureTypes, validationFileExtension } from '../../../../../../@core/data/file';

@Component({
  selector: 'skr-personnel-digital-signature-templates',
  templateUrl: './personnel-digital-signature-templates.component.html',
  styleUrls: ['./personnel-digital-signature-templates.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PersonnelDigitalSignatureTemplatesComponent implements OnInit {
  @Input()
  personnelDataFormGroup: FormGroup;

  @Output()
  personnelDataFormGroupChange = new EventEmitter<FormGroup>();

  @Output()
  savePersonnelImage = new EventEmitter();

  error = null;
  isLoading = false;

  id: number;
  digitalSignature: any;
  croppedImage: any = '';
  imageChangedEvent: any = '';

  disabled = true;

  personnelImage = null;
  personnelImageFile = null;

  nbPosition = NbPosition;

  @Input() staff: PersonnelModel;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private dialogService: NbDialogService,
    private fileService: FileService,
    private ref: ChangeDetectorRef,
    private personnelService: PersonnelService,
    private authService: AuthService,
    private toastr: NbToastrService,
    private fb: FormBuilder,
  ) {}

  ngOnInit(): void {
    this.personnelDataFormGroup = new PersonnelFormGroup();
    this.authService.getUser().subscribe((response: any) => {
      this.id = Number(this.route.snapshot.paramMap.get('id'));
      if (this.id === 0) {
        this.id = response.staff_id;
      }
      this.getDigitalSignature();
    });

    this.personnelDataFormGroup.statusChanges.subscribe((res) => {
      this.savePersonnelImage.emit(this.personnelImageFile);
      this.personnelDataFormGroupChange.emit(this.personnelDataFormGroup);
    });
  }

  getDigitalSignature() {
    this.personnelService.checkDigitalSignature(this.id).subscribe(
      (res) => {
        if (res.status) {
          this.personnelImage = res.data.digital_signature;
          this.ref.detectChanges();
        } else {
          this.error = res.message;
          this.ref.detectChanges();
        }
      },
      (error) => {},
    );
  }

  async fileChangeEvent(event) {
    if (!event.target.files || event.target.files.length === 0) {
      return;
    }

    const isFileTypeWrong = await validationFileExtension(event.target.files[0], [...digitalSignatureTypes]);
    if (isFileTypeWrong) {
      return;
    }

    this.imageChangedEvent = event;
    this.disabled = false;
  }

  imageCropped(event: ImageCroppedEvent) {
    this.croppedImage = event.base64;
  }

  openDialog(dialog: TemplateRef<any>) {
    this.imageReset();
    this.dialogService
      .open(dialog, {
        context: 'this is some additional data passed to dialog',
        closeOnBackdropClick: false,
        closeOnEsc: false,
        hasScroll: false,
        autoFocus: true,
        dialogClass: 'modal-full',
      })
      .onClose.subscribe((res) => {
        if (!res) {
          this.imageReset();
          return;
        }

        this.personnelImage = this.croppedImage;

        this.fileService.urlToFile(this.personnelImage, 'personnel_digital_signature.png', 'image/png').then((file) => {
          this.personnelImageFile = file;
          this.digitalSignature = {
            name: 'personnel_digital_signature.png',
            type: 'image/png',
          };
          this.submit();
        });

        this.ref.detectChanges();
        this.imageReset();
      });
  }

  remove() {
    this.personnelImage = '';
    this.personnelService
      .storeDigitalSignature({
        personnel_id: this.staff.personnel_id,
        digital_signature: null,
      })
      .subscribe(
        (response: any) => {
          if (response.status) {
            this.toastr.success(code.success.digital_signature_deleted, 'Digital Signature Deleted', {
              destroyByClick: true,
              duration: 2000,
              icon: 'checkmark-circle-outline',
            });
            this.isLoading = false;
            this.disabled = true;
            this.ref.detectChanges();
          } else {
            this.toastr.danger(response.message, 'Error');
            this.ref.detectChanges();
          }
        },
        (err) => {
          this.toastr.danger('Internal Server Error', 'Error');
          this.ref.detectChanges();
        },
      );
  }

  imageReset() {
    this.imageChangedEvent = '';
    this.croppedImage = '';
  }

  submit() {
    let toast: NbToastRef | null = null;

    toast = this.toastr.info(code.info.running_in_background, 'Uploading Digital Signature', {
      destroyByClick: false,
      duration: 0,
      icon: 'square',
      toastClass: 'bg-none',
      hasIcon: true,
    });

    this.personnelService
      .storeDigitalSignature({
        personnel_id: this.staff.personnel_id,
        digital_signature: this.digitalSignature,
      })
      .subscribe(
        (response: any) => {
          if (response.status) {
            this.isLoading = false;

            if (toast) {
              this.digitalSignatureUpload(toast, response.data.s3); // need to change the response to response.data.staff.s3
            }
          } else {
            if (toast) {
              toast.close();
            }
            this.toastr.danger(response.message, 'Error');
          }
          this.ref.detectChanges();
        },
        (err) => {
          if (toast) {
            toast.close();
          }
          this.ref.detectChanges();
          this.toastr.danger('Internal Server Error', 'Error');
        },
      );
  }

  digitalSignatureUpload(toast: NbToastRef, s3: S3Model) {
    this.fileService.uploadFile(s3, this.personnelImageFile).subscribe(
      (res) => {
        this.toastr.success(code.success.file_upload_succeed, 'Digital Signature', {
          destroyByClick: true,
          duration: 2000,
          icon: 'checkmark-circle-outline',
        });

        toast.close();

        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.file_upload_error, 'Digital Signature', {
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
