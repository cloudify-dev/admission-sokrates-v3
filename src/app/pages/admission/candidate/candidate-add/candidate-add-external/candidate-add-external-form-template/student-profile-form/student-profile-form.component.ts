import {
  Component,
  EventEmitter,
  OnInit,
  ChangeDetectionStrategy,
  Output,
  Input,
  ChangeDetectorRef,
} from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import * as moment from 'moment';
import { NbToastrService } from '@nebular/theme';
import { AcademicService } from '../../../../../../../@core/api/academic.service';
import { code } from '../../../../../../../@core/data/code';
import { AuthService } from '../../../../../../../@core/api/auth.service';
import {
  PERMISSION_ADMISSION_ADMIN_REGISTRATION,
  PERMISSION_ADMISSION_REGISTRATION_SIBLING,
} from '../../../../../../../@core/data/permissions';
import { AdmissionService } from '../../../../../../../@core/api/admission.service';
import { ActivatedRoute, Router } from '@angular/router';
import { LocalStorageService } from '../../../../../../../@core/utils/local-storage.service';
// import { loopingCompressImage, pureImageFileTypes, validateFiles } from '../../../../../../../@core/data/file';
// import { TranslateService } from '@ngx-translate/core';
// import { FileService } from '../../../../../../../@core/api/file.service';
import swal from 'sweetalert2';

@Component({
  selector: 'skr-student-profile-form',
  templateUrl: './student-profile-form.component.html',
  styleUrls: ['./student-profile-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentProfileFormComponent implements OnInit {
  @Input()
  registrationForm: FormGroup = null;

  @Input()
  totalChildren: any = null;

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

  @Input()
  primary: any = null;

  @Input()
  parentData: any = null;
  localStorageName = 'client.admission_candidate_profile';

  livingWiths = [
    { living_with: 'Father' },
    { living_with: 'Mother' },
    { living_with: 'Both Parents' },
    { living_with: 'Guardian' },
    { living_with: 'Dormitory' },
    { living_with: 'Boarding House' },
  ];

  childStatus = [
    { child_status: 'Biological Child' },
    { child_status: 'Foster Child' },
    { child_status: 'Step Child' },
  ];

  transports = [
    { transport: 'On Foot' },
    { transport: 'Motorcycle' },
    { transport: 'Private Car' },
    { transport: 'Bicycle' },
    { transport: 'Public Transport (Angkot, Bus)' },
    { transport: 'Train' },
    { transport: 'Ojek' },
    { transport: 'Other' },
  ];

  genders = [
    { label: 'Male', value: 'M' },
    { label: 'Female', value: 'F' },
  ];

  receivers = [{ receiver: 'Yes' }, { receiver: 'No' }];

  conditions = [{ condition: 'No' }, { condition: 'Indigo' }, { transports: 'Hyperactive' }];

  loading = {
    submit: false,
    upload: false,
  };

  subscription = {
    submit: null,
    candidateMe: null,
    detail: null,
    me: null,
  };

  error = null;
  studentForm: FormGroup;
  paramForm: FormGroup;
  sameAddress = false;
  registrationBatches: Array<any> = [];

  enableSiblingForm = false;
  profile = null;
  candidateProfile = null;
  candidateId = null;
  delayTime = 0;

  maximumFileSize = 5000000;
  // allowedFileTypes = [
  //   ...pureImageFileTypes,
  // ];

  files = [];

  heading = null;

  batches = [];

  constructor(
    private academicService: AcademicService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private localStorageService: LocalStorageService,
    private admissionService: AdmissionService,
    // private fileService: FileService,
    // private translateService: TranslateService,
    public authService: AuthService,
  ) { }

  ngOnInit(): void {
    this.heading = 'Discount Proof';
    this.localStorageService.getItem(this.localStorageName).subscribe((item) => {
      this.candidateId = item;
      // this.candidateMe();
    });
    this.enableSiblingForm = this.authService.userPermission[PERMISSION_ADMISSION_REGISTRATION_SIBLING];
    this.initStudentForm();
    this.initParamForm();
    this.onPushStudent();
    this.initTotalStudent();
    // this.candidateMe();
    this.me();
  }

  candidateMe(): void {
    if (this.subscription.candidateMe) {
      this.subscription.candidateMe.unsubscribe();
    }

    if (this.candidateId !== null) {
      this.subscription.detail = this.admissionService.candidateDetail(this.candidateId).subscribe(
        (res) => {
          if (res.status) {
            this.candidateProfile = res.data;
            this.patchValue();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.ref.detectChanges();
        },
        (err) => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        },
      );
    } else {
      this.subscription.candidateMe = this.admissionService.candidateMe().subscribe(
        (res) => {
          if (res.status) {
            this.candidateProfile = res.data;
            this.patchValue();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.ref.detectChanges();
        },
        (err) => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        },
      );
    }
  }

  me(): void {
    if (this.subscription.me) {
      this.subscription.me.unsubscribe();
    }

    this.subscription.me = this.authService.check('student-profile-form').subscribe((res) => {
      if (res.status) {
        this.profile = res.data;
      } else {
        this.toastr.danger(res.message, code.error.error);
      }
      this.ref.detectChanges();
    });
  }

  patchValue(): void {
    this.onGetStudent()
      .at(0)
      .patchValue({
        batch_id: this.candidateProfile ? this.candidateProfile.candidate.batch_id : null,
        candidate_name: this.candidateProfile ? this.candidateProfile.candidate.candidate_name : null,
        phone_number: this.candidateProfile ? this.candidateProfile.candidate.phone_number : null,
        enroll_school_level_id: this.candidateProfile ? this.candidateProfile.candidate.enroll_school_level_id : null,
        enroll_school_location_id: this.candidateProfile
          ? this.candidateProfile.candidate.enroll_school_location_id
          : null,
      });
  }

  initStudentForm(): void {
    this.studentForm = new FormGroup({
      students: new FormArray([]),
    });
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

  initTotalStudent(): void {
    if (this.totalChildren !== null) {
      for (let idx = 0; idx < this.totalChildren - 1; idx++) {
        this.onPushStudent();
      }
    }

    this.onGetStudent().controls.forEach((student: FormGroup, index: number) => {
      // set dulu baru ditambah supaya anak index pertama itu jadi diset 0
      student.get('timer').setValue(+this.delayTime);
      this.delayTime += 0.5;

      this.onChangeKpsPkhReceiver(student.value.kps_pkh_receiver, index);
      this.onChangeKipReceiver(student.value.kip_receiver, index);
    });

    this.delayTime = 0;
  }

  onNewStudent(student: any = null): FormGroup {
    return new FormGroup({
      enroll_school_level_id: new FormControl(student ? student.enroll_school_level_id : null, Validators.required),
      enroll_school_location_id: new FormControl(
        student ? student.enroll_school_location_id : null,
        Validators.required,
      ),
      batch_id: new FormControl(student ? student.batch_id : null, Validators.required),
      enroll_year_level_id: new FormControl(student ? student.enroll_year_level_id : null, Validators.required),
      enable_year_level_batch_quota: new FormControl(false),
      origin_school: new FormControl(student ? student.origin_school : null, Validators.required),
      candidate_name: new FormControl(student ? student.candidate_name : null, Validators.required),
      gender: new FormControl(student ? student.gender : null, Validators.required),
      place_of_birth: new FormControl(student ? student.place_of_birth : null, Validators.required),
      date_of_birth: new FormControl(student ? student.date_of_birth : null, Validators.required),
      birth_certification_number: new FormControl(student ? student.birth_certification_number : null),
      religion_id: new FormControl(student ? student.religion_id : null, Validators.required),
      nationality_id: new FormControl(109),
      identification_number: new FormControl(student ? student.identification_number : null),
      passport_number: new FormControl(student ? student.passport_number : null),
      passport_expiry_date: new FormControl(student ? student.expiry_date : null),
      living_with: new FormControl(student ? student.living_with : null),
      child_status: new FormControl(student ? student.child_status : null),
      child_order: new FormControl(student ? student.child_order : null),
      number_of_child: new FormControl(student ? student.number_of_child : null),
      transport_to_school: new FormControl(student ? student.transport_to_school : null),
      distance_to_school: new FormControl(student ? student.distance_to_school : null),
      estimated_time_to_school: new FormControl(student ? student.estimated_time_to_school : null),
      special_conditions: new FormControl(student ? student.special_conditions : null),
      kks_number: new FormControl(student ? student.kks_number : null),
      kps_pkh_number: new FormControl(student ? student.kps_pkh_number : null),
      kps_pkh_receiver: new FormControl(student ? student.kps_pkh_receiver : null),
      kip_receiver: new FormControl(student ? student.kip_receiver : null),
      kip_number: new FormControl(student ? student.kip_number : null),
      kip_holder_name: new FormControl(student ? student.kip_holder_name : null),
      phone_number: new FormControl(student ? student.phone_number : null, [
        Validators.pattern(/^(^\+62|62|^08)(\d{3,4}-?){2}\d{2,4}$/),
      ]),
      cellular_number: new FormControl(student ? student.cellular_number : null, [
        Validators.pattern(/^(^\+62|62|^08)(\d{3,4}-?){2}\d{2,4}$/),
      ]),
      address: new FormControl(student ? student.address : null),
      neighbourhood_number: new FormControl(student ? student.neighbourhood_number : null),
      hamlet_number: new FormControl(student ? student.hamlet_number : null),
      province_id: new FormControl(student ? student.province_id : null),
      regency_id: new FormControl(student ? student.regency_id : null),
      subdistrict_id: new FormControl(student ? student.subdistrict_id : null),
      village_id: new FormControl(student ? student.village_id : null),
      urban_village: new FormControl(student ? student.urban_village : null),
      sub_district: new FormControl(student ? student.sub_district : null),
      postal_code: new FormControl(student ? student.postal_code : null),
      discount_proof: new FormControl(student ? student.discount_proof : null),
      discount_id: new FormControl(student ? student.discount_id : []),
      date_of_birth_label: new FormControl(
        student ? moment(new Date(student.date_of_birth)).format('MMM, DD YYYY') : null,
        Validators.required,
      ),
      passport_expiry_date_label: new FormControl(
        student ? moment(new Date(student.passport_expiry_date)).format('MMM, DD YYYY') : null,
      ),
      timer: new FormControl(0),
    });
  }

  onGetStudent(): FormArray {
    return this.studentForm.get('students') as FormArray;
  }

  onPushStudent(student: any = null): void {
    this.registrationBatches.push([]);
    this.onGetStudent().push(this.onNewStudent(student));
  }

  onChangeSchoolLevelAndLocation(index, item): void {
    this.onGetStudent().at(index).get('enroll_school_level_id').markAsTouched();
    this.onGetStudent()
      .at(index)
      .get('enroll_school_level_id')
      .setValue(item ? item.school_level_id : null);

    this.onGetStudent().at(index).get('enroll_school_location_id').markAsTouched();
    this.onGetStudent()
      .at(index)
      .get('enroll_school_location_id')
      .setValue(item ? item.school_location_id : null);
  }

  onChangeYearLevel(index, item): void {
    this.onGetStudent().at(index).get('enroll_year_level_id').markAsTouched();
    this.onGetStudent()
      .at(index)
      .get('enroll_year_level_id')
      .setValue(item ? item.year_level_id : null);
  }

  // onChangeDiscountId(index, item): void {
  //   this.onGetStudent().at(index).get('discount_id').markAsTouched();
  //   this.onGetStudent().at(index).get('discount_id').setValue(item ? item.map(i => i.discount_id) : []);
  //
  //   if (!item) {
  //     this.files.splice(index, 1);
  //   }
  // }

  onChangeBatch(item: any, index: number): void {
    this.onGetStudent()
      .at(index)
      .get('batch_id')
      .setValue(item ? +item.batch_id : null);

    if (item) {
      if (item.year_levels.length > 0) {
        this.onGetStudent().at(index).get('enable_year_level_batch_quota').setValue(true);
      } else {
        this.onGetStudent().at(index).get('enable_year_level_batch_quota').setValue(false);
      }
    } else {
      this.onGetStudent().at(index).get('enable_year_level_batch_quota').setValue(false);
    }
  }

  onChangeReligion(item, index: number): void {
    this.onGetStudent()
      .at(index)
      .get('religion_id')
      .setValue(item ? +item.religion_id : null);
  }

  onChangeNationality(item, index: number): void {
    this.onGetStudent()
      .at(index)
      .get('nationality_id')
      .setValue(item ? +item.nationality_id : null);
  }

  onChangeProvince(item: any, index: number): void {
    this.onGetStudent()
      .at(index).get('province_id').setValue(item ? +item.province_id : null);

    this.onGetStudent().at(index).get('regency_id').setValue(null);
    this.onGetStudent().at(index).get('subdistrict_id').setValue(null);
    this.onGetStudent().at(index).get('sub_district').setValue(null);
    this.onGetStudent().at(index).get('village_id').setValue(null);
    this.onGetStudent().at(index).get('urban_village').setValue(null);
  }

  onChangeRegency(item: any, index: number): void {
    this.onGetStudent()
      .at(index).get('regency_id').setValue(item ? +item.regency_id : null);

    this.onGetStudent().at(index).get('subdistrict_id').setValue(null);
    this.onGetStudent().at(index).get('sub_district').setValue(null);
    this.onGetStudent().at(index).get('village_id').setValue(null);
    this.onGetStudent().at(index).get('urban_village').setValue(null);
  }

  onChangeSubdistrict(item: any, index: number): void {
    this.onGetStudent()
      .at(index).get('subdistrict_id').setValue(item ? +item.subdistrict_id : null);
    this.onGetStudent()
      .at(index).get('sub_district').setValue(item ? item.subdistrict_name : null);

    this.onGetStudent().at(index).get('village_id').setValue(null);
    this.onGetStudent().at(index).get('urban_village').setValue(null);
  }

  onChangeVillage(item: any, index: number): void {
    this.onGetStudent()
      .at(index).get('village_id').setValue(item ? +item.village_id : null);
    this.onGetStudent()
      .at(index).get('urban_village').setValue(item ? item.village_name : null);
  }

  onChangeKpsPkhReceiver(item: any, index: number): void {
    if (item === 'Yes') {
      this.onGetStudent()
        .at(index).get('kps_pkh_number').enable();
    } else {
      this.onGetStudent()
        .at(index).get('kps_pkh_number').disable();
    }
  }

  onChangeKipReceiver(item: any, index: number): void {
    if (item === 'Yes') {
      this.onGetStudent()
        .at(index).get('kip_number').enable();
      this.onGetStudent()
        .at(index).get('kip_holder_name').enable();
    } else {
      this.onGetStudent()
        .at(index).get('kip_number').disable();
      this.onGetStudent()
        .at(index).get('kip_holder_name').disable();
    }
  }

  checkSameAddress(checked: boolean, index) {
    this.sameAddress = checked;

    if (this.sameAddress) {
      this.onGetStudent()
        .at(index)
        .get('neighbourhood_number')
        .setValue(this.parentData.neighbourhood_number ? this.parentData.neighbourhood_number : null);
      this.onGetStudent()
        .at(index)
        .get('urban_village')
        .setValue(this.parentData.village_name ? this.parentData.village_name : null);
      this.onGetStudent()
        .at(index)
        .get('sub_district')
        .setValue(this.parentData.subdistrict_name ? this.parentData.subdistrict_name : null);
      this.onGetStudent()
        .at(index)
        .get('address')
        .setValue(this.parentData.address ? this.parentData.address : null);
      this.onGetStudent()
        .at(index)
        .get('postal_code')
        .setValue(this.parentData.postal_code ? this.parentData.postal_code : null);
    } else {
      this.onGetStudent().at(index).get('neighbourhood_number').setValue(null);
      this.onGetStudent().at(index).get('urban_village').setValue(null);
      this.onGetStudent().at(index).get('sub_district').setValue(null);
      this.onGetStudent().at(index).get('address').setValue(null);
      this.onGetStudent().at(index).get('postal_code').setValue(null);
    }
  }

  onCheckDateChange(index, tag, item): void {
    if (tag === 'date-of-birth') {
      this.onGetStudent().at(index).get('date_of_birth').markAsTouched();
      this.onGetStudent().at(index).get('date_of_birth').setValue(new Date(item));
      this.onGetStudent()
        .at(index)
        .get('date_of_birth_label')
        .setValue(moment(new Date(item)).format('MMM DD, YYYY'));
    } else if (tag === 'passport-expiry-date') {
      this.onGetStudent().at(index).get('passport_expiry_date').markAsTouched();
      this.onGetStudent().at(index).get('passport_expiry_date').setValue(new Date(item));
      this.onGetStudent()
        .at(index)
        .get('passport_expiry_date_label')
        .setValue(moment(new Date(item)).format('MMM DD, YYYY'));
    }
  }

  // async onFileChange(fileIndex, item) {
  //   let items = [...item.target.files] as Array<File>;
  //
  //   const file = item.target.files[0];
  //
  //   if (items.length <= 0) {
  //     return;
  //   }
  //
  //   // Validate File
  //   if (!await validateFiles(items, this.allowedFileTypes, this.maximumFileSize)) {
  //     items = null;
  //     return;
  //   }
  //
  //   const attachment = {
  //     name: file.name,
  //     type: file.type,
  //     size: file.size,
  //     url: null,
  //     file: file,
  //   };
  //
  //   const reader = new FileReader();
  //   reader.onload = (event: any) => {
  //     attachment.url = event.target.result;
  //   };
  //
  //   reader.readAsDataURL(file);
  //   // this.files[fileIndex] = attachment;
  //   this.onGetStudent().at(fileIndex).get('discount_proof').setValue(attachment);
  // }

  onClickNext(): void {
    this.onNext.emit(this.studentForm.value);
  }

  onClickPrev(): void {
    this.onPrev.emit(null);
  }

  async onSubmit(): Promise<void> {
    this.loading.upload = true;

    // for (const index of Object.keys(this.onGetStudent().value)) {
    //   if (this.onGetStudent().at(+index).get('discount_proof').value !== null) {
    //     const temp = [];
    //     temp.push(this.onGetStudent().at(+index).get('discount_proof').value);
    //     const s3path = await loopingCompressImage(temp, this.fileService, this.toastr, this.heading, 'discount-proof');
    //     // @ts-ignore
    //     this.onGetStudent().at(+index).get('discount_proof').setValue(s3path[0].image_path);
    //   }
    // }

    this.loading.upload = false;

    this.registrationForm.get('student_profile').setValue(this.studentForm.value);

    if (this.subscription.submit) {
      this.subscription.submit.unsubscribe();
    }

    this.loading.submit = true;

    const data = {
      ...this.registrationForm.value,
      permission_admission_admin_registration: this.authService.userPermission[PERMISSION_ADMISSION_ADMIN_REGISTRATION],
    };

    this.subscription.submit = (await this.admissionService.candidateExternalCreateMonolith(data)).subscribe(
      (res) => {
        if (res.error === 0) {
          const result = res.result;

          if (result.status === true) {
            this.toastr.success('Successfully Add New External Candidate!', 'Success');
            let path = '';
            if (this.profile.roles.includes('SUPERADMIN') || this.authService.userPermission[PERMISSION_ADMISSION_ADMIN_REGISTRATION]) {
              path = `/pages/admission/candidate/information/${result.data.candidates[0].candidate_id}/profile`;
            } else {
              path = '/pages/admission/information/profile';
            }

            this.router.navigate([path], { relativeTo: this.route });
          } else {
            // this.toastr.danger(result.message, code.error.error);

            swal.fire({
              title: 'Error',
              html: `<div>${result.message}</div>`,
              icon: 'error',
              confirmButtonColor: '#3085d6',
              allowOutsideClick: false,
              allowEscapeKey: false,
            });
          }
        }

        this.loading.submit = false;
        this.ref.detectChanges();
      },
      (err) => {
        // this.toastr.danger(code.error.internal_server_error, code.error.error);

        swal.fire({
          title: code.error.error,
          html: `<div>${code.error.internal_server_error}</div>`,
          icon: 'error',
          confirmButtonColor: '#3085d6',
          allowOutsideClick: false,
          allowEscapeKey: false,
        });

        this.loading.submit = false;
        this.ref.detectChanges();
      },
    );
  }

  onGetBatches(index: number, item: any) {
    if (this.batches.length === 0) {
      this.batches.push(item);
    } else {
      // cek apakah batches pada index tersebut sudah ada atau belum
      if (!this.batches[index]) {
        this.batches.push(item);
      } else {
        this.batches[index] = item;
      }
    }
    this.ref.detectChanges();
  }
}
