import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component, ElementRef,
  EventEmitter,
  Input,
  OnInit,
  Output,
  TemplateRef, ViewChild,
} from '@angular/core';
import {FormControl, FormGroup, FormGroupDirective} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {ReligionService} from '../../../../../../@core/api/religion.service';
import {NbDateService, NbDialogService, NbPosition} from '@nebular/theme';
import {FileService} from '../../../../../../@core/utils/file.service';
import {LocationService} from '../../../../../../@core/utils/location.service';
import {imageFileTypes, validationFileExtension} from '../../../../../../@core/data/file';
import {ImageCroppedEvent} from 'ngx-image-cropper/lib/interfaces';
import {StudentFormGroup} from '../../../../../../@core/data/student';

@Component({
  selector: 'skr-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentFormComponent implements OnInit {

  @ViewChild('inputStudentPhoto')
  studentPhoto: ElementRef;

  @Input()
  studentDataFormGroup: FormGroup;

  @Output()
  studentDataFormGroupChange = new EventEmitter<FormGroup>();

  @Output()
  onNext = new EventEmitter();

  @Output()
  saveStudentImage = new EventEmitter();

  isLoading = true;

  preview: any;
  religions: any;

  studentImage = null;
  studentImageFile = null;
  imageChangedEvent: any = '';
  croppedImage: any = '';
  nbPosition = NbPosition;

  min: Date;
  max: Date;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private religionService: ReligionService,
    private dialogService: NbDialogService,
    private fileService: FileService,
    private ref: ChangeDetectorRef,
    private locationService: LocationService,
    protected dateService: NbDateService<Date>,
  ) {
    this.min = this.dateService.addYear(this.dateService.today(), -1000);
    this.max = this.dateService.addYear(this.dateService.today(), 1000);
    this.isLoading = true;
  }

  ngOnInit(): void {
    this.initForm();
    // this.getLocations();
  }

  getLocations() {
    this.locationService.getPosition()
      .then(res => {
        const address = res.address ? res.address : null;
        if (address) {
          this.studentDataFormGroup.patchValue({
            city: address.city,
            districts: address.district,
            sub_district: address.subdistrict,
            village: address.street,
            address_line1: address.label,
            postal_code: address.postalCode,
          });
        }
      }, error => {
        throw Error(error);
      });
  }

  initForm() {
    this.studentDataFormGroup = new StudentFormGroup();
    this.studentDataFormGroup.addControl('path', new FormControl(null));

    this.studentDataFormGroup.statusChanges
      .subscribe(res => {
        this.saveStudentImage.emit(this.studentImageFile);
        this.studentDataFormGroupChange.emit(this.studentDataFormGroup);
      });

    this.isLoading = false;
  }

  onChangeSetCurrentAddress(item) {
    if (item === true) {
      this.studentDataFormGroup.controls['current_country_id'].setValue(+this.studentDataFormGroup.controls['country_id'].value);
      this.studentDataFormGroup.controls['current_province_id'].setValue(this.studentDataFormGroup.controls['province_id'].value);
      this.studentDataFormGroup.controls['current_city'].setValue(this.studentDataFormGroup.controls['city'].value);
      this.studentDataFormGroup.controls['current_address_line1'].setValue(this.studentDataFormGroup.controls['address_line1'].value);
      this.studentDataFormGroup.controls['current_postal_code'].setValue(this.studentDataFormGroup.controls['postal_code'].value);
      this.studentDataFormGroup.controls['current_districts'].setValue(this.studentDataFormGroup.controls['districts'].value);
      this.studentDataFormGroup.controls['current_sub_district'].setValue(this.studentDataFormGroup.controls['sub_district'].value);
      this.studentDataFormGroup.controls['current_village'].setValue(this.studentDataFormGroup.controls['village'].value);

      this.studentDataFormGroup.controls['current_country_id'].disable();
      this.studentDataFormGroup.controls['current_province_id'].disable();
      this.studentDataFormGroup.controls['current_city'].disable();
      this.studentDataFormGroup.controls['current_address_line1'].disable();
      this.studentDataFormGroup.controls['current_postal_code'].disable();
      this.studentDataFormGroup.controls['current_districts'].disable();
      this.studentDataFormGroup.controls['current_sub_district'].disable();
      this.studentDataFormGroup.controls['current_village'].disable();
    } else {
      this.studentDataFormGroup.controls['current_country_id'].enable();
      this.studentDataFormGroup.controls['current_province_id'].enable();
      this.studentDataFormGroup.controls['current_city'].enable();
      this.studentDataFormGroup.controls['current_address_line1'].enable();
      this.studentDataFormGroup.controls['current_postal_code'].enable();
      this.studentDataFormGroup.controls['current_districts'].enable();
      this.studentDataFormGroup.controls['current_sub_district'].enable();
      this.studentDataFormGroup.controls['current_village'].enable();
    }
  }

  onChangeMailingAddress(item) {
    if (item === true) {
      this.studentDataFormGroup.controls['mailing_country_id'].setValue(this.studentDataFormGroup.controls['country_id'].value);
      this.studentDataFormGroup.controls['mailing_province_id'].setValue(this.studentDataFormGroup.controls['province_id'].value);
      this.studentDataFormGroup.controls['mailing_city'].setValue(this.studentDataFormGroup.controls['city'].value);
      this.studentDataFormGroup.controls['mailing_address_line1'].setValue(this.studentDataFormGroup.controls['address_line1'].value);
      this.studentDataFormGroup.controls['mailing_postal_code'].setValue(this.studentDataFormGroup.controls['postal_code'].value);
      this.studentDataFormGroup.controls['mailing_districts'].setValue(this.studentDataFormGroup.controls['districts'].value);
      this.studentDataFormGroup.controls['mailing_sub_district'].setValue(this.studentDataFormGroup.controls['sub_district'].value);
      this.studentDataFormGroup.controls['mailing_village'].setValue(this.studentDataFormGroup.controls['village'].value);

      this.studentDataFormGroup.controls['mailing_country_id'].disable();
      this.studentDataFormGroup.controls['mailing_province_id'].disable();
      this.studentDataFormGroup.controls['mailing_city'].disable();
      this.studentDataFormGroup.controls['mailing_address_line1'].disable();
      this.studentDataFormGroup.controls['mailing_postal_code'].disable();
      this.studentDataFormGroup.controls['mailing_districts'].disable();
      this.studentDataFormGroup.controls['mailing_sub_district'].disable();
      this.studentDataFormGroup.controls['mailing_village'].disable();
    } else {
      this.studentDataFormGroup.controls['mailing_country_id'].enable();
      this.studentDataFormGroup.controls['mailing_province_id'].enable();
      this.studentDataFormGroup.controls['mailing_city'].enable();
      this.studentDataFormGroup.controls['mailing_address_line1'].enable();
      this.studentDataFormGroup.controls['mailing_postal_code'].enable();
      this.studentDataFormGroup.controls['mailing_districts'].enable();
      this.studentDataFormGroup.controls['mailing_sub_district'].enable();
      this.studentDataFormGroup.controls['mailing_village'].enable();
    }
  }

  onCancel() {
    this.router.navigate(['../'], {relativeTo: this.route});
  }

  onChangeSchoolLevel(item) {
    this.studentDataFormGroup.controls['enroll_school_location_id'].setValue(item ? +item.school_location_id : null);
    this.studentDataFormGroup.controls['enroll_school_level_id'].setValue(item ? +item.school_level_id : null);
  }

  onChangeYearLevel(item) {
    this.studentDataFormGroup.controls['enroll_year_level_id'].setValue(item ? +item.year_level_id : null);
  }

  onChangeReligion(item) {
    this.studentDataFormGroup.controls['religion_id'].setValue(item ? +item.religion_id : null);
  }

  onChangeNationality(item) {
    this.studentDataFormGroup.controls['nationality_id'].markAsTouched();
    this.studentDataFormGroup.controls['nationality_id'].setValue(item ? +item.nationality_id : null);
    if (this.studentDataFormGroup.controls['nationality_id'].value === 109) {
      this.studentDataFormGroup.controls['kitas_no'].disable();
      this.studentDataFormGroup.controls['kitas_expired_date'].disable();
    } else {
      this.studentDataFormGroup.controls['kitas_no'].enable();
      this.studentDataFormGroup.controls['kitas_expired_date'].enable();
    }
  }

  onChangeCountry(item) {
    this.studentDataFormGroup.controls['country_id'].setValue(item ? +item.country_id : null);
  }

  onChangeCountryCurrentAddress(item) {
    this.studentDataFormGroup.controls['current_country_id'].markAsTouched();
    this.studentDataFormGroup.controls['current_country_id'].setValue(item ? +item.country_id : null);
  }

  onChangeCountryMailingAddress(item) {
    this.studentDataFormGroup.controls['mailing_country_id'].markAsTouched();
    this.studentDataFormGroup.controls['mailing_country_id'].setValue(item ? +item.country_id : null);
  }

  onChangeProvince(item) {
    this.studentDataFormGroup.controls['province_id'].setValue(item ? +item.province_id : null);
  }

  onChangeProvinceCurrentAddress(item) {
    this.studentDataFormGroup.controls['current_province_id'].markAsTouched();
    this.studentDataFormGroup.controls['current_province_id'].setValue(item ? +item.province_id : null);
  }

  onChangeProvinceMailingAddress(item) {
    this.studentDataFormGroup.controls['mailing_province_id'].markAsTouched();
    this.studentDataFormGroup.controls['mailing_province_id'].setValue(item ? +item.province_id : null);
  }

  onClickNext(studentForm: FormGroupDirective) {
    this.onNext.emit(true);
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

        this.studentImage = this.croppedImage;


        this.fileService.urlToFile(this.studentImage, 'student_image.png', 'image/png')
          .then(file => {
            this.studentImageFile = file;
            this.studentDataFormGroup.get('student_photo_pathfile').patchValue({
              name: 'student_image.png',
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
    if (this.studentPhoto !== undefined) {
      this.studentPhoto.nativeElement.value = '';
    }
  }
}
