import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnInit,
  Output,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { FormControl, FormGroup, FormGroupDirective, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbDialogService, NbPosition, NbToastRef, NbToastrService } from '@nebular/theme';
import { AuthService } from '../../../../../../@core/api/auth.service';
import { GeneralService } from '../../../../../../@core/api/general.service';
import { PersonnelService } from '../../../../../../@core/api/personnel.service';
import { CountryModel } from '../../../../../../@core/data/country';
import { NationalityModel } from '../../../../../../@core/data/nationality';
import { PersonnelModel } from '../../../../../../@core/data/personnel';
import { ProvinceModel } from '../../../../../../@core/data/province';
import { ReligionModel } from '../../../../../../@core/data/religion';
import { RoleModel } from '../../../../../../@core/data/roles';
import { FileService } from '../../../../../../@core/utils/file.service';
import { code } from '../../../../../../@core/data/code';
import { PersonnelFormGroup } from '../../../../../../@core/data/personnel';
import { imageFileTypes, validationFileExtension } from '../../../../../../@core/data/file';
import { ImageCroppedEvent } from 'ngx-image-cropper/lib/interfaces';
import { S3Model } from '../../../../../../@core/data/s3';
import * as moment from 'moment';

@Component({
  selector: 'skr-edit-personnel-profile-templates',
  templateUrl: './edit-personnel-profile-templates.component.html',
  styleUrls: ['./edit-personnel-profile-templates.component.scss'],
})
export class EditPersonnelProfileTemplatesComponent implements OnInit {

  @ViewChild('inputPersonnelPhoto')
  personnelPhoto: ElementRef;

  @Input()
  personnelDataFormGroup: FormGroup;

  @Output()
  personnelDataFormGroupChange = new EventEmitter<FormGroup>();

  @Output()
  savePersonnelImage = new EventEmitter();

  error = null;
  personnel_data: FormGroup;
  nbPosition = NbPosition;

  @Input() student: any;

  loading: boolean;
  id: number;
  isSaving: boolean;

  isLoading = true;

  data: PersonnelModel;
  preview: any;
  religions: ReligionModel[];
  supervisors: any;
  countries: CountryModel[];
  provinces: ProvinceModel[];
  roles: RoleModel[];
  nationalities: NationalityModel[];

  personnelPhotoPreview: any;
  personnelPhotoFilename: any;
  personnelPhotoFiletype: any;
  personnelPhotoFile: any;

  personnelImage = null;
  personnelImageFile = null;
  imageChangedEvent: any = '';
  croppedImage: any = '';

  s3url: any = null;
  uploadToS3 = false;
  checkedCurrent = false;
  checkedMailing = false;

  dateOfBirth = null;
  passportExpiryDate = null;
  kitasExpiryDate = null;
  dateOfJoin = null;

  constructor(
    private generalService: GeneralService,
    private router: Router,
    private route: ActivatedRoute,
    private dialogService: NbDialogService,
    private fileService: FileService,
    private ref: ChangeDetectorRef,
    private personnelService: PersonnelService,
    private authService: AuthService,
    private toastr: NbToastrService,
  ) {
    this.isLoading = true;
  }

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.initForm();
    this.getPersonnelDetails();
    this.getReligions();
    this.getSupervisors();
    this.getProvinces();
    this.getCountries();
    this.getNationalities();
  }

  getSupervisors() {
    this.personnelService.getSupervisorList().subscribe(
      (res) => {
        if (res.status) {
          this.supervisors = res.data;
          this.ref.detectChanges();
        }
      },
      (error) => {
        throw Error(error);
      },
    );
  }

  getProvinces() {
    this.generalService.getProvinces().subscribe(
      (res) => {
        if (res.status) {
          this.provinces = res.data;
          this.ref.detectChanges();
        }
      },
      (error) => {
        throw Error(error);
      },
    );
  }

  getCountries() {
    this.generalService.getCountries().subscribe(
      (res) => {
        if (res.status) {
          this.countries = res.data;
          this.ref.detectChanges();
        }
      },
      (error) => {
        throw Error(error);
      },
    );
  }

  getReligions() {
    this.generalService.getReligions().subscribe(
      (res) => {
        if (res.status) {
          this.religions = res.data;
          this.ref.detectChanges();
        }
      },
      (error) => {
        throw Error(error);
      },
    );
  }

  getNationalities() {
    this.generalService.getNationalities().subscribe(
      (res) => {
        if (res.status) {
          this.nationalities = res.data;
          this.ref.detectChanges();
        }
      },
      (error) => {
        throw Error(error);
      },
    );
  }

  getPersonnelDetails() {
    this.loading = true;
    this.personnelService.getPersonnelProfile(this.id).subscribe(
      (response: any) => {
        if (response.status) {
          this.data = response.data;
          this.personnelDataFormGroup.patchValue({
            staff_name: this.data.staff_name,
            personnel_id: this.data.personnel_id,
            position: this.data.position,
            teaching_role: this.data.teaching_role,
            supervisor: this.data.supervisor,
            join_date_to_school: new Date(this.data.join_date_to_school),
            gender: this.data.gender,
            religion_id: this.data.religion_id,
            place_of_birth: this.data.place_of_birth,
            date_of_birth: new Date(this.data.date_of_birth),
            marital_status: this.data.marital_status,
            nationality_id: this.data.nationality_id,
            identification_number: this.data.identification_number,
            passport_no: this.data.passport_no,
            passport_expired_date: new Date(this.data.passport_expired_date),
            kitas_no: this.data.kitas_no,
            kitas_expired_date: new Date(this.data.kitas_expired_date),
            phone_number: this.data.phone_number,
            cellular_number: this.data.cellular_number,
            email: this.data.email,
            address_line1: this.data.address_line1,
            city: this.data.city,
            postal_code: this.data.postal_code,
            province_id: this.data.province_id,
            country_id: this.data.country_id,
            mailing_address_line1: this.data.mailing_address_line1,
            mailing_city: this.data.mailing_city,
            mailing_postal_code: this.data.mailing_postal_code,
            mailing_province_id: this.data.mailing_province_id,
            mailing_country_id: this.data.country_id,
            current_address_line1: this.data.current_address_line1,
            current_city: this.data.current_city,
            current_postal_code: this.data.current_postal_code,
            current_province_id: this.data.current_province_id,
            current_country_id: this.data.current_country_id,
            employment_type: this.data.employment_type,
            teacher_photo_pathfile: null,
            department: this.data.department,
          });
          // this.dateOfJoin = moment(new Date(this.data.join_date_to_school)).format('MMM DD, YYYY');
          // this.dateOfBirth = moment(new Date(this.data.date_of_birth)).format('MMM DD, YYYY');
          // this.passportExpiryDate = moment(new Date(this.data.passport_expired_date)).format('MMM DD, YYYY');
          // this.kitasExpiryDate = moment(new Date(this.data.kitas_expired_date)).format('MMM DD, YYYY');

          if (
            this.data.country_id === this.data.current_country_id &&
            this.data.province_id === this.data.current_province_id &&
            this.data.city === this.data.current_city &&
            this.data.address_line1 === this.data.current_address_line1 &&
            this.data.postal_code === this.data.current_postal_code
          ) {
            this.checkedCurrent = true;
          }

          if (
            this.data.country_id === this.data.mailing_country_id &&
            this.data.province_id === this.data.mailing_province_id &&
            this.data.city === this.data.mailing_city &&
            this.data.address_line1 === this.data.mailing_address_line1 &&
            this.data.postal_code === this.data.mailing_postal_code
          ) {
            this.checkedMailing = true;
          }

          this.personnelImage = `${this.data.teacher_photo_pathfile}`;
        }

        this.ref.detectChanges();
      },
      (error) => {
        this.toastr.danger('could not load profile');
      },
    );
  }

  initForm() {
    this.personnelDataFormGroup = new PersonnelFormGroup();
    this.personnelDataFormGroup.addControl('path', new FormControl(null));
    this.personnelDataFormGroup.statusChanges.subscribe((res) => {
      this.savePersonnelImage.emit(this.personnelImageFile);
      this.personnelDataFormGroupChange.emit(this.personnelDataFormGroup);
    });
    this.isLoading = false;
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

        this.fileService.urlToFile(this.personnelImage, 'personnel_image.png', 'image/png').then((file) => {
          this.uploadToS3 = true;
          this.personnelImageFile = file;
          this.personnelDataFormGroup.get('teacher_photo_pathfile').patchValue({
            name: 'personnel_image.png',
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
    if (this.personnelPhoto !== undefined) {
      this.personnelPhoto.nativeElement.value = '';
    }
  }


  onChangeJoinDate(item) {
    this.personnelDataFormGroup.controls['join_date_to_school'].setValue(moment(new Date(item)).toISOString());
  }

  onChangeDateofBirth(item) {
    this.personnelDataFormGroup.controls['date_of_birth'].setValue(moment(new Date(item)).toISOString());
  }

  onChangePassportExpiry(item) {
    this.personnelDataFormGroup.controls['passport_expired_date'].setValue(moment(new Date(item)).toISOString());
  }

  onChangeKitasExpiry(item) {
    this.personnelDataFormGroup.controls['kitas_expired_date'].setValue(moment(new Date(item)).toISOString());
  }

  onChangeSetCurrentAddress(item) {
    this.personnelDataFormGroup.controls['is_set_current_address'].markAsTouched();
    this.personnelDataFormGroup.controls['is_set_current_address'].setValue(item === true ? true : false);

    if (item === true) {
      this.personnelDataFormGroup.controls['current_country_id'].patchValue(
        this.personnelDataFormGroup.controls['country_id'].value,
      );
      this.personnelDataFormGroup.controls['current_province_id'].patchValue(
        this.personnelDataFormGroup.controls['province_id'].value,
      );
      this.personnelDataFormGroup.controls['current_city'].setValue(this.personnelDataFormGroup.controls['city'].value);
      this.personnelDataFormGroup.controls['current_address_line1'].setValue(
        this.personnelDataFormGroup.controls['address_line1'].value,
      );
      this.personnelDataFormGroup.controls['current_postal_code'].setValue(
        this.personnelDataFormGroup.controls['postal_code'].value,
      );

      this.personnelDataFormGroup.controls['current_country_id'].disable();
      this.personnelDataFormGroup.controls['current_province_id'].disable();
      this.personnelDataFormGroup.controls['current_city'].disable();
      this.personnelDataFormGroup.controls['current_address_line1'].disable();
      this.personnelDataFormGroup.controls['current_postal_code'].disable();
    } else {
      this.personnelDataFormGroup.controls['current_country_id'].enable();
      this.personnelDataFormGroup.controls['current_province_id'].enable();
      this.personnelDataFormGroup.controls['current_city'].enable();
      this.personnelDataFormGroup.controls['current_address_line1'].enable();
      this.personnelDataFormGroup.controls['current_postal_code'].enable();
    }
  }

  onChangeMailingAddress(item) {
    this.personnelDataFormGroup.controls['is_set_mailing_address'].markAsTouched();
    this.personnelDataFormGroup.controls['is_set_mailing_address'].setValue(item === true ? true : false);

    if (item === true) {
      this.personnelDataFormGroup.controls['mailing_country_id'].setValue(
        this.personnelDataFormGroup.controls['country_id'].value,
      );
      this.personnelDataFormGroup.controls['mailing_province_id'].setValue(
        this.personnelDataFormGroup.controls['province_id'].value,
      );
      this.personnelDataFormGroup.controls['mailing_city'].setValue(this.personnelDataFormGroup.controls['city'].value);
      this.personnelDataFormGroup.controls['mailing_address_line1'].setValue(
        this.personnelDataFormGroup.controls['address_line1'].value,
      );
      this.personnelDataFormGroup.controls['mailing_postal_code'].setValue(
        this.personnelDataFormGroup.controls['postal_code'].value,
      );

      this.personnelDataFormGroup.controls['mailing_country_id'].disable();
      this.personnelDataFormGroup.controls['mailing_province_id'].disable();
      this.personnelDataFormGroup.controls['mailing_city'].disable();
      this.personnelDataFormGroup.controls['mailing_address_line1'].disable();
      this.personnelDataFormGroup.controls['mailing_postal_code'].disable();
    } else {
      this.personnelDataFormGroup.controls['mailing_country_id'].enable();
      this.personnelDataFormGroup.controls['mailing_province_id'].enable();
      this.personnelDataFormGroup.controls['mailing_city'].enable();
      this.personnelDataFormGroup.controls['mailing_address_line1'].enable();
      this.personnelDataFormGroup.controls['mailing_postal_code'].enable();
    }
  }

  async onSubmit(personnelEditForm: FormGroupDirective): Promise<void> {
    let toast: NbToastRef | null = null;

    const date1 = new Date(this.personnelDataFormGroup.controls['join_date_to_school'].value).setHours(23, 59, 59, 0);
    this.personnelDataFormGroup.get('join_date_to_school').setValue(moment(new Date(date1))['_i']);

    const date2 = new Date(this.personnelDataFormGroup.controls['date_of_birth'].value).setHours(23, 59, 59, 0);
    this.personnelDataFormGroup.get('date_of_birth').setValue(moment(new Date(date2))['_i']);

    const date3 = new Date(this.personnelDataFormGroup.controls['passport_expired_date'].value).setHours(23, 59, 59, 0);
    this.personnelDataFormGroup.get('passport_expired_date').setValue(moment(new Date(date3))['_i']);

    const date4 = new Date(this.personnelDataFormGroup.controls['kitas_expired_date'].value).setHours(23, 59, 59, 0);
    this.personnelDataFormGroup.get('kitas_expired_date').setValue(moment(new Date(date4))['_i']);

    toast = this.toastr.info(code.info.running_in_background, 'Update student data', {
      destroyByClick: false,
      duration: 0,
      icon: 'square',
      // iconPack: 'loader',
      toastClass: 'bg-none',
      hasIcon: true,
    });
    if (toast && this.uploadToS3) {
      await this.personnelImageUpload(toast);
    }
    this.personnelService.updatePersonnel(this.personnelDataFormGroup.value, this.id).subscribe(
      (response: any) => {
        this.isSaving = false;
        if (response.status) {
          this.toastr.success(response.message, 'Edit sucessfull', {
            destroyByClick: true,
            duration: 2000,
            icon: 'checkmark-circle-outline',
          });
          toast.close();
          this.ref.detectChanges();
          this.onCancel();
        } else {
          this.toastr.danger(response.message, 'Edit Personnel', {
            destroyByClick: true,
            duration: 2000,
            icon: 'close-circle-outline',
          });
          if (toast) {
            toast.close();
          }
          this.ref.detectChanges();
        }
      },
      (error) => {
        this.toastr.danger('Invalid Response', 'Edit Personnel', {
          destroyByClick: true,
          duration: 2000,
          icon: 'close-circle-outline',
        });
        if (toast) {
          toast.close();
        }
        this.ref.detectChanges();
      },
    );
  }

  onCancel() {
    this.router.navigate([`../profile`], { relativeTo: this.route });
  }

  async personnelImageUpload(toast: NbToastRef) {
    this.s3url = await this.fileService.uploadFileS3(this.personnelImageFile, 'teacher/profile');
    if (this.s3url) {
      this.personnelDataFormGroup.get('path').setValue(this.s3url);
      this.toastr.success(code.success.file_upload_succeed, 'Personnel Image', {
        destroyByClick: true,
        duration: 2000,
        icon: 'checkmark-circle-outline',
      });
      toast.close();
      this.ref.detectChanges();
    } else {
      this.toastr.danger(code.error.file_upload_error, 'Personnel Image', {
        destroyByClick: true,
        duration: 2000,
        icon: 'close-circle-outline',
      });
      toast.close();
      this.ref.detectChanges();
    }
  }
}
