import {
  Component,
  EventEmitter,
  OnInit,
  OnChanges,
  SimpleChanges,
  ChangeDetectionStrategy,
  Output,
  Input,
  ChangeDetectorRef,
  OnDestroy,
} from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import * as moment from 'moment';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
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
import swal from 'sweetalert2';

@Component({
  selector: 'skr-student-profile-form-v2',
  templateUrl: './student-profile-form.component.html',
  styleUrls: ['./student-profile-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentProfileFormV2Component implements OnInit, OnChanges, OnDestroy {
  private readonly STORAGE_KEY = 'student_profile_form_draft';
  private formSubscription: any;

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
  currentStudentIndex = 0;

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
  ) {}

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
    this.restoreFormData();
    this.setupAutoSave();
    // this.candidateMe();
    this.me();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.totalChildren && !changes.totalChildren.firstChange && this.studentForm) {
      const desired = +this.totalChildren || 1;
      const current = this.onGetStudent().length;

      if (desired > current) {
        for (let i = current; i < desired; i++) {
          this.onPushStudent();
        }
      } else if (desired < current) {
        for (let i = current - 1; i >= desired; i--) {
          this.onGetStudent().removeAt(i);
          this.registrationBatches.splice(i, 1);
        }
      }

      if (this.currentStudentIndex >= desired) {
        this.currentStudentIndex = desired - 1;
      }

      this.delayTime = 0;
      this.onGetStudent().controls.forEach((student: FormGroup) => {
        student.get('timer').setValue(+this.delayTime);
        this.delayTime += 0.5;
      });
      this.delayTime = 0;

      this.ref.detectChanges();
    }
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

    this.subscription.me = this.authService.check('student-profile-form-v2').subscribe((res) => {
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

    this.onGetStudent().controls.forEach((student: FormGroup) => {
      // set dulu baru ditambah supaya anak index pertama itu jadi diset 0
      student.get('timer').setValue(+this.delayTime);
      this.delayTime += 0.5;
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
      kps_pkh_number: new FormControl(student ? student.kps_kph_number : null),
      kps_kph_receiver: new FormControl(student ? student.kps_kph_receiver : null),
      kip_receiver: new FormControl(student ? student.kip_receiver : null),
      kip_number: new FormControl(student ? student.kip_number : null),
      kip_holder_name: new FormControl(student ? student.kip_holder_name : null),
      phone_number: new FormControl(student ? student.phone_number : null), // [Validators.pattern(/^(\+62|62|0)([2-7]|9)\d(\d)?[2-9](\d){6,7}$/)]
      cellular_number: new FormControl(student ? student.cellular_number : null, [
        Validators.pattern(/^(^\+62|62|^08)(\d{3,4}-?){2}\d{2,4}$/),
      ]),
      address: new FormControl(student ? student.address : null),
      neighbourhood_number: new FormControl(student ? student.neighbourhood_number : null),
      hamlet_number: new FormControl(student ? student.hamlet_number : null),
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

  onChangeBatch(item, index: number): void {
    this.onGetStudent()
      .at(index)
      .get('batch_id')
      .setValue(item ? +item.batch_id : null);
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

  onNextStudent(): void {
    if (this.currentStudentIndex < this.onGetStudent().length - 1) {
      this.currentStudentIndex++;
      this.scrollToTop();
    }
  }

  onPrevStudent(): void {
    if (this.currentStudentIndex > 0) {
      this.currentStudentIndex--;
      // this.scrollToTop();
    }
  }

  onTabChange(event: any): void {
    const tabTitle: string = event.tabTitle || '';
    const match = tabTitle.match(/^Student (\d+)/);
    if (match) {
      this.currentStudentIndex = +match[1] - 1;
      // this.scrollToTop();
    }
  }

  private scrollToTop(): void {
    setTimeout(() => {
      const selectors = [
        '.nb-layout-scroll-container',
        'nb-layout-column',
        '.scrollable-container',
        'nb-layout .layout-container .content',
      ];
      let scrolled = false;
      for (const selector of selectors) {
        const el = document.querySelector(selector);
        if (el && el.scrollHeight > el.clientHeight) {
          el.scrollTo({ top: 0, behavior: 'smooth' });
          scrolled = true;
          break;
        }
      }
      if (!scrolled) {
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 50);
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
            // Clear localStorage setelah submit berhasil
            localStorage.removeItem('candidate_v2_external_form_draft');
            localStorage.removeItem('father_parent_form_draft');
            localStorage.removeItem('mother_parent_form_draft');
            localStorage.removeItem('guardian_parent_form_draft');
            localStorage.removeItem('student_profile_form_draft');
            localStorage.removeItem('sibling_profile_form_draft');
            // tslint:disable-next-line:no-console
            console.log('[AutoSave] All form drafts cleared after successful submission');

            this.toastr.success('Successfully Add New External Candidate!', 'Success');
            let path = '';
            if (
              this.profile.roles.includes('SUPERADMIN') ||
              this.authService.userPermission[PERMISSION_ADMISSION_ADMIN_REGISTRATION]
            ) {
              path = `/pages/admission/candidate-v2/information-v2/${result.data.candidates[0].candidate_id}/profile`;
            } else {
              path = '/pages/admission/information-v2/profile';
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

  ngOnDestroy(): void {
    if (this.formSubscription) {
      this.formSubscription.unsubscribe();
    }
  }

  private setupAutoSave(): void {
    this.formSubscription = this.studentForm.valueChanges
      .pipe(debounceTime(1000), distinctUntilChanged())
      .subscribe((formValue) => {
        if (this.hasAnyValue(formValue)) {
          this.saveFormData(formValue);
        }
      });
  }

  private hasAnyValue(obj: any): boolean {
    if (!obj) return false;
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        const value = obj[key];
        if (value === null || value === undefined || value === '') {
          continue;
        }
        if (typeof value === 'object') {
          if (Array.isArray(value) && value.length > 0) {
            return true;
          }
          if (this.hasAnyValue(value)) {
            return true;
          }
        } else {
          return true;
        }
      }
    }
    return false;
  }

  private saveFormData(formValue: any): void {
    const dataToSave = {
      formData: formValue,
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(dataToSave));
    // tslint:disable-next-line:no-console
    console.log('[AutoSave Student] Form data saved');
  }

  private restoreFormData(): void {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        const savedData = JSON.parse(saved);
        if (savedData && savedData.formData) {
          // tslint:disable-next-line:no-console
          console.log('[AutoRestore Student] Restoring form data');

          const formData = savedData.formData;

          if (formData.students && Array.isArray(formData.students)) {
            formData.students = formData.students.map((student) => {
              const restoredStudent = { ...student };

              if (student.date_of_birth_label) {
                restoredStudent.date_of_birth_label = moment(new Date(student.date_of_birth_label)).format(
                  'MMM DD, YYYY',
                );
              }

              if (student.passport_expiry_date_label) {
                restoredStudent.passport_expiry_date_label = moment(
                  new Date(student.passport_expiry_date_label),
                ).format('MMM DD, YYYY');
              }

              return restoredStudent;
            });
          }

          this.studentForm.patchValue(formData, { emitEvent: false });
          this.ref.detectChanges();
        }
      }
    } catch (error) {
      console.error('[AutoRestore Student] Error:', error);
    }
  }
}
