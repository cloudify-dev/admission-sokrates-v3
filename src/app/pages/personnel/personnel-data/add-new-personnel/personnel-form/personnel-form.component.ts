import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  OnInit,
  Output,
  Input,
  TemplateRef, ViewChild, ElementRef,
} from '@angular/core';
import { FormControl, FormGroup, FormGroupDirective } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbDialogService, NbPosition } from '@nebular/theme';
import { AuthService } from '../../../../../@core/api/auth.service';
import { GeneralService } from '../../../../../@core/api/general.service';
import { PersonnelService } from '../../../../../@core/api/personnel.service';
import { CountryModel } from '../../../../../@core/data/country';
import { NationalityModel } from '../../../../../@core/data/nationality';
import { PersonnelModel } from '../../../../../@core/data/personnel';
import { ProvinceModel } from '../../../../../@core/data/province';
import { ReligionModel } from '../../../../../@core/data/religion';
import { RoleModel } from '../../../../../@core/data/roles';
import { SchoolLocationModel } from '../../../../../@core/data/school-location';
import { FileService } from '../../../../../@core/utils/file.service';
import { PersonnelFormGroup } from '../../../../../@core/data/personnel';
import { imageFileTypes, validationFileExtension } from '../../../../../@core/data/file';
import { ImageCroppedEvent } from 'ngx-image-cropper/lib/interfaces';
import * as moment from 'moment';

@Component({
  selector: 'skr-personnel-form',
  templateUrl: './personnel-form.component.html',
  styleUrls: ['./personnel-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PersonnelFormComponent implements OnInit {

  @ViewChild('inputPersonnelPhoto')
  personnelPhoto: ElementRef;

  @Input()
  personnelDataFormGroup: FormGroup;

  @Output()
  onNext = new EventEmitter();

  @Output()
  personnelDataFormGroupChange = new EventEmitter<FormGroup>();

  @Output()
  savePersonnelImage = new EventEmitter();

  selectedNationalities = null;
  paramForm: FormGroup;

  preview: any;
  religions: ReligionModel[];
  supervisors: PersonnelModel[];
  countries: CountryModel[];
  provinces: ProvinceModel[];
  roles: RoleModel[];
  nationalities: NationalityModel[];
  schoolLocations: SchoolLocationModel[] = [];

  personnelPhotoPreview: any;

  s3url: any = null;
  personnelImage = null;
  personnelImageFile = null;
  imageChangedEvent: any = '';
  croppedImage: any = '';
  nbPosition = NbPosition;

  constructor(
    private generalService: GeneralService,
    private router: Router,
    private route: ActivatedRoute,
    private dialogService: NbDialogService,
    private fileService: FileService,
    private ref: ChangeDetectorRef,
    private personnelService: PersonnelService,
    private authService: AuthService,
  ) {
  }

  ngOnInit(): void {
    this.initForm();
    this.initParamForm();
    this.getReligions();
    this.getSupervisors();
    this.getProvinces();
    this.getCountries();
    this.getRoles();
    this.getNationalities();
  }

  getRoles() {
    this.authService
      .getRoles({
        size: 100,
        offset: 0,
      })
      .subscribe(
        (res) => {
          if (res.status) {
            this.roles = res.data;
          }
        },
        (error) => {
          throw Error(error);
        },
      );
  }

  getSupervisors() {
    this.personnelService.getSupervisorList().subscribe(
      (res) => {
        if (res.status) {
          this.supervisors = res.data;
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
          this.selectedNationalities = 109;
        }
      },
      (error) => {
        throw Error(error);
      },
    );
  }

  initParamForm() {
    this.paramForm = new FormGroup({
      academic_year: new FormControl(null),
      period_id: new FormControl(null),
      angkatan: new FormControl(null),
      school_location_id: new FormControl(null),
      school_level_id: new FormControl(null),
      year_level_id: new FormControl(null),
      pathway_id: new FormControl(null),
    });
  }

  initForm() {
    this.personnelDataFormGroup = new PersonnelFormGroup();
    this.personnelDataFormGroup.addControl('path', new FormControl(null));

    this.personnelDataFormGroup.statusChanges.subscribe((res) => {
      this.savePersonnelImage.emit(this.personnelImageFile);
      this.personnelDataFormGroupChange.emit(this.personnelDataFormGroup);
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
      .onClose.subscribe( (res) => {
      if (!res) {
        this.imageReset();
        return;
      }

      this.personnelImage = this.croppedImage;

      this.fileService.urlToFile(this.personnelImage, 'personnel_image.png', 'image/png').then((file) => {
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

  onChangeSchoolLevelAndLocation(item) {
    this.personnelDataFormGroup.controls['school_location_id'].markAsTouched();
    this.personnelDataFormGroup.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.personnelDataFormGroup.controls['school_level_id'].markAsTouched();
    this.personnelDataFormGroup.controls['school_level_id'].setValue(item ? item.school_level_id : null);
  }

  onChangeNationality(item) {
    this.personnelDataFormGroup.controls['nationality_id'].setValue(item ? +item.nationality_id : null);
  }

  onChangeCountry(item) {
    this.personnelDataFormGroup.controls['country_id'].setValue(item ? +item.country_id : null);
  }

  onChangeProvince(item) {
    this.personnelDataFormGroup.controls['province_id'].setValue(item ? +item.province_id : null);
  }

  onChangeReligion(item) {
    this.personnelDataFormGroup.controls['religion_id'].setValue(item ? +item.religion_id : null);
  }

  onChangeJoinDateToSchool(item) {
    this.personnelDataFormGroup.controls['join_to_date_school'].setValue(moment(new Date(item)).toISOString());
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

  onChangeCountryCurrentAddress(item) {
    this.personnelDataFormGroup.controls['current_country_id'].markAsTouched();
    this.personnelDataFormGroup.controls['current_country_id'].setValue(item ? +item.country_id : null);
  }

  onChangeProvinceCurrentAddress(item) {
    this.personnelDataFormGroup.controls['current_province_id'].markAsTouched();
    this.personnelDataFormGroup.controls['current_province_id'].setValue(item ? +item.province_id : null);
  }

  onChangeCountryMailingAddress(item) {
    this.personnelDataFormGroup.controls['mailing_country_id'].markAsTouched();
    this.personnelDataFormGroup.controls['mailing_country_id'].setValue(item ? +item.country_id : null);
  }

  onChangeProvinceMailingAddress(item) {
    this.personnelDataFormGroup.controls['mailing_province_id'].markAsTouched();
    this.personnelDataFormGroup.controls['mailing_province_id'].setValue(item ? +item.province_id : null);
  }

  onChangeSetCurrentAddress(item) {
    this.personnelDataFormGroup.controls['is_set_current_address'].markAsTouched();
    this.personnelDataFormGroup.controls['is_set_current_address'].setValue(item === true ? true : false);

    if (item === true) {
      this.personnelDataFormGroup.controls['current_country_id'].setValue(
        this.personnelDataFormGroup.controls['country_id'].value,
      );
      this.personnelDataFormGroup.controls['current_province_id'].setValue(
        this.personnelDataFormGroup.controls['province_id'].value,
      );
      this.personnelDataFormGroup.controls['current_city'].setValue(this.personnelDataFormGroup.controls['city'].value);
      this.personnelDataFormGroup.controls['current_address_line1'].setValue(
        this.personnelDataFormGroup.controls['address_line1'].value,
      );
      this.personnelDataFormGroup.controls['current_postal_code'].setValue(
        this.personnelDataFormGroup.controls['postal_code'].value,
      );
    } else {
      this.personnelDataFormGroup.controls['current_country_id'].setValue(null);
      this.personnelDataFormGroup.controls['current_province_id'].setValue(null);
      this.personnelDataFormGroup.controls['current_city'].setValue(null);
      this.personnelDataFormGroup.controls['current_address_line1'].setValue(null);
      this.personnelDataFormGroup.controls['current_postal_code'].setValue(null);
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
    } else {
      this.personnelDataFormGroup.controls['mailing_country_id'].setValue(null);
      this.personnelDataFormGroup.controls['mailing_province_id'].setValue(null);
      this.personnelDataFormGroup.controls['mailing_city'].setValue(null);
      this.personnelDataFormGroup.controls['mailing_address_line1'].setValue(null);
      this.personnelDataFormGroup.controls['mailing_postal_code'].setValue(null);
    }
  }

  onClickNext(personnelAddForm: FormGroupDirective) {
    this.onNext.emit(true);
  }

  onCancel() {
    this.router.navigate(['../'], { relativeTo: this.route });
  }
}
