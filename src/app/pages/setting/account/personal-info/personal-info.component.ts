import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, TemplateRef} from '@angular/core';
import {FormControl, FormGroup, ValidationErrors, Validators} from '@angular/forms';
import {faSpinner} from '@fortawesome/free-solid-svg-icons';
import {Observable, of} from 'rxjs';
import {delay, map, tap} from 'rxjs/operators';
import {NbDialogService, NbPosition, NbToastRef, NbToastrService} from '@nebular/theme';
import {ImageCroppedEvent} from 'ngx-image-cropper/lib/interfaces';
import {imageFileTypes, validationFileExtension} from '../../../../@core/data/file';
import {AuthService} from '../../../../@core/api/auth.service';
import {code} from '../../../../@core/data/code';
import {regexEmail} from '../../../../@core/data/regex';
import {FileService} from '../../../../@core/utils/file.service';
import {S3Model} from '../../../../@core/data/s3';

@Component({
  selector: 'skr-personal-info',
  templateUrl: './personal-info.component.html',
  styleUrls: ['./personal-info.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PersonalInfoComponent implements OnInit {

  fa = {
    spinner: faSpinner,
  };

  nbPosition = NbPosition;

  form: FormGroup;

  check = {
    username: true,
    email: true,
  };
  loading = {
    init: true,
    username: false,
    email: false,
    save: false,
    upload_photo: false,
  };
  error = {
    init: null,
    submit: null,
  };
  success = {
    submit: null,
  };

  nickname = null;
  profileImage = null;
  profileImageFile = null;
  imageChangedEvent: any = '';
  croppedImage: any = '';

  constructor(
    private ref: ChangeDetectorRef,
    private dialogService: NbDialogService,
    private authService: AuthService,
    private fileService: FileService,
    private toastr: NbToastrService,
  ) {

  }

  ngOnInit(): void {
    this.initProfile();
  }

  initProfile() {
    this.authService.accountProfileGet()
      .subscribe(res => {
        if (res.status) {

          this.generateNickname(res.data.name);

          this.form = new FormGroup({
            name: new FormControl(res.data.name, [Validators.required]),
            username: new FormControl(res.data.username, {
              // validators: [Validators.required],
              asyncValidators: this.usernameValidator.bind(this),
              updateOn: 'change',
            }),
            email: new FormControl(res.data.email, {
              // validators: [Validators.required],
              asyncValidators: [this.emailValidator.bind(this)],
              updateOn: 'change',
            }),
            profile_image: new FormControl(null),
          }, {
            updateOn: 'change',
          });

          this.profileImage = res.data.photo_url;
        } else {
          this.error.init = res.message;
        }

        this.loading.init = false;
        this.ref.detectChanges();
      }, err => {
        this.loading.init = false;
        this.error.init = code.error.internal_server_error;
        this.ref.detectChanges();
      });
  }

  generateNickname(name: string) {
    this.nickname = '';
    const names = name.split(' ').slice(0, 2);
    for (let i = 0; i < 2; i++) {
      if (!names[i]) {
        continue;
      }
      this.nickname += names[i].substr(0, 1);
    }
  }

  private usernameValidator(control: FormControl): Observable<ValidationErrors | null> {

    if (this.form && !control.value) {
      this.loading.username = false;
      return of({
        required: true,
      });
    }

    this.loading.username = true;
    return this.authService.accountCheckUsername(control.value)
      .pipe(
        map(result => result.data),
        map((result: boolean) => {
          this.loading.username = false;
          if (!result) {
            return {
              usernameInvalid: true,
            };
          }

          return null;
        }),
        tap(() => setTimeout(() => this.ref.detectChanges(), 0)),
      );
  }

  private emailValidator(control: FormControl): Observable<ValidationErrors | null> {

    if (this.form && !control.value) {
      this.loading.email = false;
      setTimeout(() => this.ref.detectChanges(), 0);
      return of({
        required: true,
      });
    }

    if (!regexEmail.test(control.value)) {
      this.loading.email = false;
      setTimeout(() => this.ref.detectChanges(), 0);
      return of({
        emailFormatInvalid: true,
      });
    }

    this.loading.email = true;
    return this.authService.accountCheckEmail(control.value)
      .pipe(
        map(result => result.data),
        map((result: boolean) => {
          this.loading.email = false;
          if (!result) {
            return {
              emailInvalid: true,
            };
          }
          return null;
        }),
        tap(() => setTimeout(() => this.ref.detectChanges(), 0)),
      );
  }

  openDialog(dialog: TemplateRef<any>) {
    this.imageReset();
    this
      .dialogService
      .open(dialog, {
        context: 'this is some additional data passed to dialog',
        closeOnBackdropClick: false,
        closeOnEsc: false,
        hasScroll: false,
        autoFocus: true,
        dialogClass: 'modal-full',
      })
      .onClose
      .subscribe(res => {
        if (!res) {
          this.imageReset();
          return;
        }

        this.profileImage = this.croppedImage;

        this.fileService.urlToFile(this.profileImage, 'profile_image.png', 'image/png')
          .then(file => {
            this.profileImageFile = file;
            this.form.get('profile_image').patchValue({
              name: 'profile_image.png',
              type: 'image/png',
            });
          });

        this.ref.detectChanges();
        this.imageReset();
      });
  }

  imageReset() {
    this.imageChangedEvent = '';
    this.croppedImage = '';
  }

  async fileChangeEvent(event) {

    if (!event.target.files || event.target.files.length === 0) {
      return;
    }

    const isFileTypeWrong = await validationFileExtension(event.target.files[0], [...imageFileTypes]);
    if (isFileTypeWrong) {

      return;
    }

    this.imageChangedEvent = event;
  }

  imageCropped(event: ImageCroppedEvent) {
    this.croppedImage = event.base64;
  }

  onSubmit() {
    this.error.submit = null;
    this.success.submit = null;

    if (this.form.invalid) {
      return;
    }

    this.loading.save = true;

    let toast: NbToastRef | null = null;
    if (this.form.value.profile_image) {
      this.loading.upload_photo = true;

      toast = this.toastr.info(code.info.running_in_background, 'Uploading profile image', {
        destroyByClick: false,
        duration: 0,
        icon: 'square',
        // iconPack: 'loader',
        toastClass: 'bg-none',
        hasIcon: true,
      });
    }

    this.ref.detectChanges();

    this.authService.accountProfileUpdate(this.form.value)
      .subscribe(res => {
        if (res.status) {
          this.success.submit = code.success.profile_updated;
          this.form.patchValue(res.data);

          this.generateNickname(res.data.name);

          // do upload file
          if (toast) {
            this.profileImageUpload(toast, res.data.s3);
          }
        } else {
          this.error.submit = res.message;
          this.loading.upload_photo = false;

          if (toast) {
            toast.close();
          }
        }

        this.loading.save = false;
        this.ref.detectChanges();
      }, err => {
        this.loading.save = false;
        this.loading.upload_photo = false;
        this.error.submit = code.error.internal_server_error;
        this.ref.detectChanges();

        if (toast) {
          toast.close();
        }
      });
  }

  profileImageUpload(toast: NbToastRef, s3: S3Model) {

    this.fileService.uploadFile(s3, this.profileImageFile)
      .subscribe(res => {
        this.toastr.success(code.success.file_upload_succeed, 'Profile Image', {
          destroyByClick: true,
          duration: 2000,
          icon: 'checkmark-circle-outline',
        });

        toast.close();
        this.loading.upload_photo = false;

        this.ref.detectChanges();
      }, err => {

        this.toastr.danger(code.error.file_upload_error, 'Profile Image', {
          destroyByClick: true,
          duration: 2000,
          icon: 'close-circle-outline',
        });

        toast.close();
        this.loading.upload_photo = false;

        this.ref.detectChanges();
      });
  }
}
