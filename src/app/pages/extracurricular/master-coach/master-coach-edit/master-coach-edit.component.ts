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
import {MasterCoachModel} from '../../../../@core/data/master-coach';

@Component({
  selector: 'skr-master-coach-edit',
  templateUrl: './master-coach-edit.component.html',
  styleUrls: ['./master-coach-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasterCoachEditComponent implements OnInit {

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

  subscribe = {
    getCoaches: null,
    url: null,
  };

  loading = {
    save: false,
    upload_photo: false,
    unique: false,
    detail: false,
    upload: false,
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
  data = null;
  coachId = null;
  dateOfBirth = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private extracurricularService: ExtracurricularService,
    private academicService: AcademicService,
    private ref: ChangeDetectorRef,
    private fileService: FileService,
    private dialogService: NbDialogService,
    private activatedRoute: ActivatedRoute,
  ) {
  }

  ngOnInit(): void {
    this.initForm();
    this.getParams();
  }

  initForm(): void {
    this.form = new FormGroup({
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
    });
  }

  getParams(): void {
    if (this.subscribe.url) {
      this.subscribe.url.unsubscribe();
    }

    this.subscribe.url = this.activatedRoute.params
      .subscribe(params => {
        if (typeof params['id'] !== 'undefined') {
          this.coachId = +params['id'];
          this.getCoach();
        } else {
          this.error = 'need coach id';
          this.coachId = null;
        }
      });
  }

  getCoach(): void {
    this.loading.detail = true;

    if (this.subscribe.getCoaches) {
      this.subscribe.getCoaches.unsubscribe();
    }

    this.subscribe.getCoaches = this.extracurricularService.masterCoachDetail(this.coachId)
      .subscribe(res => {
        if (res.status) {
          this.data = res.data.coach_profile;
          this.form.patchValue({
            school_location_id: +this.data.school_location_id,
            position: this.data.position,
            name: this.data.name,
            coach_id_number: this.data.coach_id_number,
            gender: this.data.gender,
            religion_id: this.data.religion_id,
            date_of_birth: new Date(this.data.date_of_birth),
            place_of_birth: this.data.place_of_birth,
            marital_status: this.data.marital_status,
            nationality_id: this.data.nationality_id,
            nationality_id_type: this.data.nationality_id_type,
            nationality_id_number: this.data.nationality_id_number,
            npwp: this.data.npwp,
            phone_number: this.data.phone_number,
            cellular_number: this.data.cellular_number,
            email_address: this.data.email_address,
            alternative_email_address: this.data.alternative_email_address,
            country_id: this.data.country_id,
            province_id: this.data.province_id,
            city: this.data.city,
            full_address: this.data.full_address,
            postal_code: this.data.postal_code,
            coach_fee: this.data.coach_fee,
            bank_account: this.data.bank_account,
            account_number: this.data.account_number,
            account_holder_name: this.data.account_holder_name,
            bank_office_branch: this.data.bank_office_branch,
            institute_name: this.data.institute_name,
            institute_address: this.data.institute_address,
            institute_office_number: this.data.institute_office_number,
            institute_email_address: this.data.institute_email_address,
            coach_photo_pathfile: this.data.coach_photo_pathfile,
            coach_remarks: this.data.coach_remarks,
          });

          this.dateOfBirth = moment(new Date(this.data.date_of_birth)).format('MMM DD, YYYY');

          this.coachImage = this.data.coach_profile.coach_photo_pathfile ? this.data.coach_profile.coach_photo_pathfile : 'https://ypii.sokrates.xyz/assets/img/default_avatar.png';

          this.form.controls['coach_photo_pathfile'].setValue(null);
        } else {
          this.error = res.message;
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.detail = false;
        this.ref.detectChanges();
      }, err => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error);
        this.loading.detail = false;
        this.ref.detectChanges();
      });
  }

  onChangeSchoolLevel(item, index): void {
    const coachHistory = this.form.get('coach_history') as FormArray;
    coachHistory.at(index).get('school_level_id').setValue(item ? +item.school_level_id : null);
  }

  onClickSave() {
    this.router.navigate(['../profile'], {relativeTo: this.route});
  }

  onChangeDOB(item): void {
    this.form.controls['date_of_birth'].setValue(moment(new Date(item)).toISOString());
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
            this.form.controls['coach_photo_pathfile'].patchValue({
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
    this.form.controls['coach_photo_pathfile'].setValue(null);
  }

  async onSubmit(): Promise<void> {
    this.loading.save = true;
    if (this.form.controls['coach_photo_pathfile'] !== null) {
      // console.log('temporary placeholde for upload_photo');
      const toast = this.toastr.info(code.info.running_in_background, 'Uploading Album', {
        destroyByClick: false,
        duration: 0,
        icon: 'square',
        toastClass: 'bg-none',
        hasIcon: true,
      });
      let isError = false;
      let s3url;
      try {
        if (this.coachImageFile) {
          s3url = await this.fileService.uploadFileS3(this.coachImageFile, 'extracurricular/master-coach');
        }
      } catch (e) {
        isError = true;
        this.loading.upload = false;
        toast.close();
        this.toastr.danger(code.error.file_upload_error, code.error.error);
      }
      if (!isError) {
        this.form.get('path').setValue(s3url);
        toast.close();
      }
    } else {
      this.toastr.success('Master Coach Successfully Edited!', code.success.success);
    }
    const date1 = new Date(this.form.controls['date_of_birth'].value).setHours(23, 59, 59, 0);
    this.form.get('date_of_birth').setValue(moment(new Date(date1))['_i']);

    this.extracurricularService.masterCoachProfileUpdate(this.coachId, this.form.value).subscribe(async res => {
      if (res.status) {
        this.toastr.success('Master Coach Successfully Edited!', code.success.success);
        this.onCancel();
      } else {
        this.toastr.danger(res.message, code.error.error);
        this.onCancel();
      }
      this.loading.save = false;
    }, (error) => {
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.loading.save = false;
    });
  }

  onChangeSchoolLocation(item) {
    this.form.controls['school_location_id'].setValue(item ? +item.school_location_id : null);
  }

  onChangeReligion(item) {
    this.form.controls['religion_id'].setValue(item ? +item.religion_id : null);
  }

  onChangeNationality(item) {
    this.form.controls['nationality_id'].setValue(item ? +item.nationality_id : null);
  }

  onChangeNationalityIDType(item) {
    this.form.controls['nationality_id_type'].setValue(item ? item : null);
  }

  onChangeCountry(item) {
    this.form.controls['country_id'].setValue(item ? +item.country_id : null);
  }

  onChangeProvince(item) {
    this.form.controls['province_id'].setValue(item ? +item.province_id : null);
  }

  onCancel() {
    this.router.navigate([`../profile`], {relativeTo: this.route});
  }


}
