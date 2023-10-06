import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, TemplateRef} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {code} from '../../../../@core/data/code';
import {NbDialogService, NbPosition, NbToastRef, NbToastrService} from '@nebular/theme';
import {ExtracurricularService} from '../../../../@core/api/extracurricular.service';
import {FileService} from '../../../../@core/utils/file.service';
import {imageFileTypes, validationFileExtension} from '../../../../@core/data/file';
import {ImageCroppedEvent} from 'ngx-image-cropper/lib/interfaces';
import {S3Model} from '../../../../@core/data/s3';
import {AcademicService} from '../../../../@core/api/academic.service';
import * as moment from 'moment';

@Component({
  selector: 'skr-master-coach-add',
  templateUrl: './master-coach-add.component.html',
  styleUrls: ['./master-coach-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasterCoachAddComponent implements OnInit {

  form: FormGroup;
  next: boolean = false;

  validation = {
    unique: true,
  };

  subscriber = {
    save: null,
    upload: null,
    unique: null,
  };

  loading = {
    save: false,
    upload_photo: false,
    unique: false,
  };

  nationalityTypeIds = ['KTP', 'Passport'];
  error = null;
  coaches = null;
  coachImage = null;
  coachImageFile = null;
  imageChangedEvent: any = '';
  croppedImage: any = '';
  nbPosition = NbPosition;
  valid = true;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private extracurricularService: ExtracurricularService,
    private academicService: AcademicService,
    private ref: ChangeDetectorRef,
    private fileService: FileService,
    private dialogService: NbDialogService,
  ) {
  }

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.form = new FormGroup({
      coach_profile: new FormGroup({
        school_location_id: new FormControl(null, Validators.required),
        position: new FormControl(null, Validators.required),
        name: new FormControl(null, Validators.required),
        coach_id_number: new FormControl(null, Validators.required),
        gender: new FormControl(null, Validators.required),
        religion_id: new FormControl(null),
        date_of_birth: new FormControl(null, Validators.required),
        place_of_birth: new FormControl(null, Validators.required),
        marital_status: new FormControl(null),
        nationality_id: new FormControl(null),
        nationality_id_type: new FormControl(null),
        nationality_id_number: new FormControl(null),
        npwp: new FormControl(null),
        phone_number: new FormControl(null),
        cellular_number: new FormControl(null),
        email_address: new FormControl(null),
        alternative_email_address: new FormControl(null),
        country_id: new FormControl(null),
        province_id: new FormControl(null),
        city: new FormControl(null),
        full_address: new FormControl(null),
        postal_code: new FormControl(null),
        coach_fee: new FormControl(null, Validators.required),
        bank_account: new FormControl(null),
        account_number: new FormControl(null),
        account_holder_name: new FormControl(null),
        bank_office_branch: new FormControl(null),
        institute_name: new FormControl(null),
        institute_address: new FormControl(null),
        institute_office_number: new FormControl(null),
        institute_email_address: new FormControl(null),
        coach_photo_pathfile: new FormControl(null),
        path: new FormControl(null),
        coach_remarks: new FormControl(null),
      }),
      coach_history: new FormArray([], null),
    });
  }

  getCoaches(coachId: string): void {
    if (this.subscriber.unique) {
      this.subscriber.unique.unsubscribe();
    }

    this.loading.unique = true;
    this.subscriber.unique =
      this
        .extracurricularService.masterCoachUnique({
        search: coachId,
      })
        .subscribe(res => {
          if (res.status) {
            this.coaches = res.data;
            if (this.coaches.length > 0) {
              this.toastr.warning(`Coach ID ${coachId} already exists!`, code.warning.warning, {
                duration: 5000,
                preventDuplicates: true,
              });
              this.validation.unique = false;
            } else {
              this.validation.unique = true;
            }
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.unique = false;
          this.ref.detectChanges();
        }, err => {
          this.loading.unique = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
  }

  onChangeCoachID(): void {
    const coachID = this.form.get('coach_profile').get('coach_id_number').value;
    if (coachID === '') {
      return;
    }
    this.getCoaches(coachID);
  }

  onChangeDateOfBirth(item) {
    this.form.get('coach_profile').get('date_of_birth').setValue(item.target.value);
  }

  getCoachProfile(): FormGroup {
    return <FormGroup>this.form.get('coach_profile');
  }

  getCoachHistory(): FormArray {
    return <FormArray>this.form.get('coach_history');
  }

  onChangeSchoolLevel(item, index): void {
    const coachHistory = this.form.get('coach_history') as FormArray;
    coachHistory.at(index).get('school_level_id').setValue(item ? +item.school_level_id : null);
  }

  onChangeExcul(item, index): void {
    const coachingAs = this.form.get('coach_history') as FormArray;
    coachingAs.at(index).get('coaching_as').setValue(item ? +item.category_id : null);
  }

  onClickAdd() {
    this.getCoachHistory().push(this.AddFormGroup());
  }

  onClickRemove() {
    this.getCoachHistory().removeAt(this.getCoachHistory().length - 1);
  }

  onChangeJoinDate(item, index): void {
    this.getCoachHistory().at(index).value.join_date = moment(new Date(item)).format('MMM DD, YYYY');
  }

  onChangeEndDate(item, index): void {
    this.getCoachHistory().at(index).value.end_date = moment(new Date(item)).format('MMM DD, YYYY');
  }

  AddFormGroup() {
    return new FormGroup({
      school: new FormControl(null),
      coaching_as: new FormControl(null),
      extracurricular_name: new FormControl(null),
      school_level_id: new FormControl(null),
      join_date: new FormControl(null),
      end_date: new FormControl(null),
    });
  }

  onClickSave() {
    this.router.navigate(['../profile'], {relativeTo: this.route});
  }

  imageReset() {
    this.imageChangedEvent = '';
    this.croppedImage = '';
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

        this.coachImage = this.croppedImage;

        this.fileService.urlToFile(this.coachImage, 'coach_image.png', 'image/png')
          .then(file => {
            this.coachImageFile = file;
            this.getCoachProfile().controls['coach_photo_pathfile'].patchValue({
              name: 'coach_image.png',
              type: 'image/png',
            });
          });
        this.ref.detectChanges();
        this.imageReset();
      });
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

  async coachImageUpload(toast: NbToastRef) {

    if (this.subscriber.upload) {
      this.subscriber.upload.unsubscribe();
    }

    this.subscriber.upload =
      await this.fileService
        .uploadFileS3(this.coachImageFile, 'extracurricular/master-coach');
        if (this.subscriber.upload) {
          this.toastr.success(code.success.file_upload_succeed, 'Coach Image', {
            destroyByClick: true,
            duration: 2000,
            icon: 'checkmark-circle-outline',
          });

          toast.close();
          this.loading.upload_photo = false;
          this.ref.detectChanges();
        } else {
          this.toastr.danger(code.error.file_upload_error, 'Coach Image', {
            destroyByClick: true,
            duration: 2000,
            icon: 'close-circle-outline',
          });
          toast.close();
          this.loading.upload_photo = false;
          this.ref.detectChanges();
        }
        this.getCoachProfile().controls['path'].setValue(this.subscriber.upload);
  }

  nextStep(): void {
    this.next = true;
  }

  back(): void {
    this.next = false;
  }

  async onSubmit(): Promise<void> {
    if (this.form.invalid) {
      return;
    }

    let toast: NbToastRef | null = null;
    if (this.coachImageFile) {
      this.loading.upload_photo = true;

      toast = this.toastr.info(code.info.running_in_background, 'Uploading profile image', {
        destroyByClick: false,
        duration: 0,
        icon: 'square',
        toastClass: 'bg-none',
        hasIcon: true,
      });
    }
    // do upload file
    if (toast) {
      await this.coachImageUpload(toast);
    }

    this.ref.detectChanges();
    if (this.subscriber.save) {
      this.subscriber.save.unsubscribe();
    }

    this.loading.save = true;
    this.subscriber.save =
      this
        .extracurricularService
        .masterCoachCreate(this.form.value)
        .subscribe(res => {
          if (res.status) {
            this.toastr.success('Data added', 'Success');
            this.router.navigate(['../'], {relativeTo: this.route});
          } else {
            if (toast) {
              toast.close();
            }
            this.error = res.message;
            this.toastr.danger(res.message, 'Error');
          }
          this.loading.save = false;
          this.ref.detectChanges();
        }, error => {
          this.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error);
          this.loading.save = false;
          this.ref.detectChanges();
        });
  }

  onChangeSchoolLocation(item) {
    this.getCoachProfile().controls['school_location_id'].setValue(item ? +item.school_location_id : null);
  }

  onChangeReligion(item) {
    this.getCoachProfile().controls['religion_id'].setValue(item ? +item.religion_id : null);
  }

  onChangeNationality(item) {
    this.getCoachProfile().controls['nationality_id'].setValue(item ? +item.nationality_id : null);
  }

  onChangeNationalityIDType(item) {
    this.getCoachProfile().controls['nationality_id_type'].setValue(item ? item : null);
  }

  onChangeCountry(item) {
    this.getCoachProfile().controls['country_id'].setValue(item ? +item.country_id : null);
  }

  onChangeProvince(item) {
    this.getCoachProfile().controls['province_id'].setValue(item ? +item.province_id : null);
  }

}
