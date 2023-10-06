import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  OnInit,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {FormGroup} from '@angular/forms';
import {StudentDataService} from '../../../../../../@core/api/student-data.service';
import {FileService} from '../../../../../../@core/utils/file.service';
import {S3Model} from '../../../../../../@core/data/s3';
import {code} from '../../../../../../@core/data/code';
import {NbDateService, NbDialogService, NbPosition, NbToastRef, NbToastrService} from '@nebular/theme';
import {StudentFormGroup} from '../../../../../../@core/data/student';
import {imageFileTypes, validationFileExtension} from '../../../../../../@core/data/file';
import {ImageCroppedEvent} from 'ngx-image-cropper/lib/interfaces';
import {TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'skr-student-data-form-edit-student',
  templateUrl: './student-edit.component.html',
  styleUrls: ['./student-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentDataFormEditStudentComponent implements OnInit {

  @ViewChild('inputStudentPhoto')
  studentPhoto: ElementRef;

  id: number;
  disabled_current: boolean;
  disabled_mailing: boolean;

  studentDataFormGroup: FormGroup;
  hasData: boolean;
  error: any;

  s3url: any = null;
  studentImage = null;
  studentImageFile = null;
  imageChangedEvent: any = '';
  croppedImage: any = '';
  nbPosition = NbPosition;

  loading = {
    init: false,
    save: false,
  };

  min: Date;
  max: Date;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private studentService: StudentDataService,
    private ref: ChangeDetectorRef,
    private fileService: FileService,
    private toastr: NbToastrService,
    private dialogService: NbDialogService,
    private translateService: TranslateService,
    protected dateService: NbDateService<Date>,
  ) {
    this.min = this.dateService.addYear(this.dateService.today(), -1000);
    this.max = this.dateService.addYear(this.dateService.today(), 1000);
  }

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.initForm();
    this.getStudentDetails();
  }

  onCancel() {
    this.router.navigate([`../../${this.id}/profile`], {relativeTo: this.route});
  }

  initForm() {
    this.studentDataFormGroup = new StudentFormGroup();
  }

  getStudentDetails() {
    this.loading.init = true;
    this.hasData = false;
    this.studentService.getStudentProfile(this.id)
      .subscribe(
        (response: any) => {
          if (response.status) {
            this.ref.detach();

            this.hasData = true;
            this.disabled_current = false;

            for (const key in this.studentDataFormGroup.controls) {
              if (response.data[key]) {
                if (
                  key === 'date_of_birth'
                  || key === 'join_date_school'
                  || key === 'kitas_expired_date'
                  || key === 'passport_expired_date'
                ) {
                  response.data[key] = new Date(response.data[key]);
                }
                this.studentDataFormGroup.controls[key].patchValue(response.data[key]);
              }
            }

            if (response.data.student_photo_pathfile) {
              this.studentImage = response.data.student_photo_pathfile;
            }

            if (this.studentDataFormGroup.get('nationality_id').value === '109') {
              this.studentDataFormGroup.controls['kitas_no'].disable();
            } else {
              this.studentDataFormGroup.controls['kitas_no'].enable();
            }

            this.loading.init = false;

            this.ref.reattach();
            this.ref.detectChanges();
          }
        });
  }

  async onSubmit() {

    let toast: NbToastRef | null = null;
    const value = this.studentDataFormGroup.value;

    this.loading.save = true;

    if (this.disabled_current) {
      value.current_city = value.city;
      value.current_address_line1 = value.address_line1;
      value.current_postal_code = value.postal_code;
      value.current_districts = value.districts;
      value.current_sub_district = value.sub_district;
      value.current_village = value.village;
    }
    if (this.disabled_mailing) {
      value.mailing_city = value.city;
      value.mailing_address_line1 = value.address_line1;
      value.mailing_postal_code = value.postal_code;
      value.mailing_districts = value.districts;
      value.mailing_sub_district = value.sub_district;
      value.mailing_village = value.village;
    }

    if (this.studentImageFile) {
      toast = this.toastr.info(code.info.running_in_background, 'Update student data', {
        destroyByClick: false,
        duration: 0,
        icon: 'square',
        // iconPack: 'loader',
        toastClass: 'bg-none',
        hasIcon: true,
      });
    } else {
      value.student_photo_pathfile = null;
    }

    if (toast) {
      await this.studentImageUpload(toast, value);
    }

    this.studentService.updateStudent(this.id, value)
      .subscribe((response: any) => {
        this.loading.save = false;
        if (response.status) {

          this.translateService.get('student_data.menu')
            .subscribe(text => {
              this.toastr.success(text.edit_student_data, code.success.success, {
                destroyByClick: true,
                duration: 2000,
                icon: 'checkmark-circle-outline',
              });
            });

          this.onCancel();
        } else {

          this.toastr.danger(response.message, 'Edit Student', {
            destroyByClick: true,
            duration: 2000,
            icon: 'close-circle-outline',
          });

          if (toast) {
            toast.close();
          }
          this.ref.detectChanges();

        }
      }, error => {
        this.toastr.danger('Invalid Response', 'Edit Student', {
          destroyByClick: true,
          duration: 2000,
          icon: 'close-circle-outline',
        });
        if (toast) {
          toast.close();
        }
        this.ref.detectChanges();
      });
  }

  onChangeSchoolLevelRelation(item) {
    this.studentDataFormGroup.controls['enroll_school_location_id'].setValue(item ? item.school_location_id : null);
    this.studentDataFormGroup.controls['enroll_school_level_id'].setValue(item ? item.school_level_id : null);
  }

  onChangeYearLevelRelation(item) {
    this.studentDataFormGroup.controls['enroll_year_level_id'].setValue(item ? item.year_level_id : null);
  }

  onChangeReligion(item) {
    if (item !== null) {
      if (item.religion_id !== null) {
        this.studentDataFormGroup.controls['religion_id'].setValue(item ? item.religion_id : null);
      }
    }
  }

  onChangeNationality(item) {
    this.studentDataFormGroup.controls['nationality_id'].markAsTouched();
    this.studentDataFormGroup.controls['nationality_id'].setValue(item ? +item.nationality_id : null);
    if (this.studentDataFormGroup.get('nationality_id').value === 109) {
      this.studentDataFormGroup.controls['kitas_no'].disable();
      this.studentDataFormGroup.controls['kitas_expired_date'].disable();
    } else {
      this.studentDataFormGroup.controls['kitas_no'].enable();
      this.studentDataFormGroup.controls['kitas_expired_date'].enable();
    }
  }

  onChangeCountry(item, type: string) {
    if (type === 'default') {
      this.studentDataFormGroup.controls['country_id'].markAsTouched();
      this.studentDataFormGroup.controls['country_id'].setValue(item ? +item.country_id : null);
    } else if (type === 'current') {
      this.studentDataFormGroup.controls['current_country_id'].markAsTouched();
      this.studentDataFormGroup.controls['current_country_id'].setValue(item ? +item.country_id : null);
    } else {
      this.studentDataFormGroup.controls['mailing_country_id'].markAsTouched();
      this.studentDataFormGroup.controls['mailing_country_id'].setValue(item ? +item.country_id : null);
    }
    // console.log(this.studentDataFormGroup.get('country_id').value)
  }

  onChangeProvince(item, type: string) {
    if (type === 'default') {
      this.studentDataFormGroup.controls['province_id'].markAsTouched();
      this.studentDataFormGroup.controls['province_id'].setValue(item ? item.province_id : null);
    } else if (type === 'current') {
      this.studentDataFormGroup.controls['current_province_id'].markAsTouched();
      this.studentDataFormGroup.controls['current_province_id'].setValue(item ? item.province_id : null);
    } else {
      this.studentDataFormGroup.controls['mailing_province_id'].markAsTouched();
      this.studentDataFormGroup.controls['mailing_province_id'].setValue(item ? item.province_id : null);
    }
  }

  onChangeSetCurrentAddress(item = false) {
    this.disabled_current = item;
    if (item) {
      this.studentDataFormGroup.get('current_country_id').setValue(this.studentDataFormGroup.controls['country_id'].value);
      this.studentDataFormGroup.get('current_province_id').setValue(this.studentDataFormGroup.controls['province_id'].value);
      this.studentDataFormGroup.get('current_city').setValue(this.studentDataFormGroup.controls['city'].value);
      this.studentDataFormGroup.get('current_address_line1').setValue(this.studentDataFormGroup.controls['address_line1'].value);
      this.studentDataFormGroup.get('current_postal_code').setValue(this.studentDataFormGroup.controls['postal_code'].value);
      this.studentDataFormGroup.get('current_districts').setValue(this.studentDataFormGroup.controls['districts'].value);
      this.studentDataFormGroup.get('current_sub_district').setValue(this.studentDataFormGroup.controls['sub_district'].value);
      this.studentDataFormGroup.get('current_village').patchValue(this.studentDataFormGroup.controls['village'].value);
    } else {
      this.studentDataFormGroup.get('current_country_id').setValue(null);
      this.studentDataFormGroup.get('current_province_id').setValue(null);
      this.studentDataFormGroup.get('current_city').setValue(null);
      this.studentDataFormGroup.get('current_address_line1').setValue(null);
      this.studentDataFormGroup.get('current_postal_code').setValue(null);
      this.studentDataFormGroup.get('current_districts').setValue(null);
      this.studentDataFormGroup.get('current_sub_district').setValue(null);
      this.studentDataFormGroup.get('current_village').patchValue(null);
    }
  }

  onChangeMailingAddress(item) {
    this.disabled_mailing = item;
    if (item) {
      this.studentDataFormGroup.controls['mailing_country_id'].setValue(this.studentDataFormGroup.controls['country_id'].value);
      this.studentDataFormGroup.controls['mailing_province_id'].setValue(this.studentDataFormGroup.controls['province_id'].value);
      this.studentDataFormGroup.controls['mailing_city'].setValue(this.studentDataFormGroup.controls['city'].value);
      this.studentDataFormGroup.controls['mailing_postal_code'].setValue(this.studentDataFormGroup.controls['postal_code'].value);
      this.studentDataFormGroup.controls['mailing_districts'].setValue(this.studentDataFormGroup.controls['districts'].value);
      this.studentDataFormGroup.controls['mailing_sub_district'].setValue(this.studentDataFormGroup.controls['sub_district'].value);
      this.studentDataFormGroup.controls['mailing_village'].setValue(this.studentDataFormGroup.controls['village'].value);
    } else {
      this.studentDataFormGroup.controls['mailing_country_id'].setValue(null);
      this.studentDataFormGroup.controls['mailing_province_id'].setValue(null);
      this.studentDataFormGroup.controls['mailing_city'].setValue(null);
      this.studentDataFormGroup.controls['mailing_postal_code'].setValue(null);
      this.studentDataFormGroup.controls['mailing_districts'].setValue(null);
      this.studentDataFormGroup.controls['mailing_sub_district'].setValue(null);
      this.studentDataFormGroup.controls['mailing_village'].setValue(null);
    }
  }

  onClickBack() {
    if (this.router.url === '/pages/student/student-data/' + this.id + '/student-edit') {
      this.router.navigate(['pages/student/student-data', this.id, 'profile']);
    } else {
      this.router.navigate(['pages/student/my-profile']);
    }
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

  async studentImageUpload(toast: NbToastRef, value: any) {

    this.s3url = await this.fileService.uploadFileS3(this.studentImageFile, 'student/profile');
      if (this.s3url) {
        value.path = this.s3url;
        this.toastr.success(code.success.file_upload_succeed, 'Student Image', {
          destroyByClick: true,
          duration: 2000,
          icon: 'checkmark-circle-outline',
        });
        toast.close();
        this.ref.detectChanges();
      } else {
        this.toastr.danger(code.error.file_upload_error, 'Student Image', {
          destroyByClick: true,
          duration: 2000,
          icon: 'close-circle-outline',
        });
        toast.close();
        this.ref.detectChanges();
      }
  }
}
