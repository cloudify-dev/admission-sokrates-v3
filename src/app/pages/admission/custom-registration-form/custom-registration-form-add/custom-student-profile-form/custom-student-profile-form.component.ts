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
import { AuthService } from '../../../../../@core/api/auth.service';
import { PERMISSION_ADMISSION_REGISTRATION_SIBLING } from '../../../../../@core/data/permissions';
import { AdmissionService } from '../../../../../@core/api/admission.service';
import { ActivatedRoute, Router } from '@angular/router';
import { pureImageFileTypes } from '../../../../../@core/data/file';
import { code } from '../../../../../@core/data/code';
import { LocalStorageService } from '../../../../../@core/utils/local-storage.service';

@Component({
  selector: 'skr-custom-student-profile-form',
  templateUrl: './custom-student-profile-form.component.html',
  styleUrls: ['./custom-student-profile-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CustomStudentProfileFormComponent implements OnInit {
  @Input()
  registrationForm: FormGroup = null;

  @Input()
  totalChildren: any = null;

  @Input()
  studentsForm: any = [];

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

  formSetting = [
    { english: 'School Destination', indo: 'Sekolah Tujuan', toggle: true, required: true, force: true },
    { english: 'Year Level', indo: ' Tingkat Sekolah', toggle: true, required: true, force: true },
    { english: 'Origin School', indo: 'Sekolah Asal', toggle: true, required: true, force: true },
    { english: 'Student Full Name', indo: 'Nama Lengkap Siswa', toggle: true, required: true, force: true },
    { english: 'Gender', indo: 'Jenis Kelamin', toggle: true, required: true, force: true },
    { english: 'Place of Birth', indo: 'Tempat Lahir', toggle: true, required: true, force: true },
    { english: 'Date of Birth', indo: 'Tanggal Lahir', toggle: true, required: true, force: true },
    { english: 'BIRTH DATE CERTIFICATION NUMBER', indo: 'NOMOR REGISTRASI AKTA LAHIR', toggle: true, required: false },
    { english: 'Religion', indo: 'Agama', toggle: true, required: true, force: true },
    { english: 'Nationality', indo: 'Kebanggasan', toggle: true, required: false },
    { english: 'Nationality ID', indo: 'Nomor Induk Kependudukan', toggle: true, required: false },
    { english: 'Passport Number', indo: 'Nomor Passport', toggle: true, required: false },
    { english: 'Passport Expiry Date', indo: 'Tanggal Kadaluwarsa Passport', toggle: true, required: false },
    { english: 'Living with', indo: 'Tinggal bersama dengan', toggle: true, required: false },
    { english: 'Child Status', indo: 'Status Anak', toggle: true, required: false },
    { english: 'Child Order', indo: 'Anak Ke', toggle: true, required: false },
    { english: 'FROM NUMBER OF CHILD', indo: 'JUMLAH BERSAUDARA', toggle: true, required: false },
    { english: 'TRANSPORT TO SCHOOL', indo: 'TRANSPORTASI KE SEKOLAH', toggle: true, required: false },
    { english: 'DISTANCE TO SCHOOL', indo: 'JARAK KE SEKOLAH', toggle: true, required: false },
    { english: 'ESTIMATED TIME TO SCHOOL', indo: 'PERKIRAAN WAKTU KE SEKOLAH', toggle: true, required: false },
    { english: 'Special Conditions', indo: 'Berkebutuhan Khusus', toggle: true, required: false },
    {
      english: 'KKS (KARTU KELUARGA SEJAHTERA) NUMBER',
      indo: 'NOMOR KKS (KARTU KELUARGA SEJAHTERA)',
      toggle: true,
      required: false,
    },
    {
      english: 'KPS (KARTU PERLINDUNGAN SOSIAL) / PKH (PROGRAM KELUARGA HARAPAN) RECEIVER',
      indo: 'PENERIMA KPS (KARTU PERLINDUNGAN SOSIAL) / PKH (PROGRAM KELUARGA HARAPAN)',
      toggle: true,
      required: false,
    },
    {
      english: 'KPS (KARTU PERLINDUNGAN SOSIAL) / PKH (PROGRAM KELUARGA HARAPAN) NUMBER',
      indo: 'NOMOR KPS (KARTU PERLINDUNGAN SOSIAL) / PKH (PROGRAM KELUARGA HARAPAN)',
      toggle: true,
      required: false,
    },
    {
      english: 'KIP (KARTU INDONESIA PINTAR) RECEIVER',
      indo: 'PENERIMA KIP (KARTU INDONESIA PINTAR)',
      toggle: true,
      required: false,
    },
    {
      english: 'KIP (KARTU INDONESIA PINTAR) NUMBER',
      indo: 'KIP (KARTU INDONESIA PINTAR) NUMBER',
      toggle: true,
      required: false,
    },
    {
      english: 'KIP (KARTU INDONESIA PINTAR) HOLDER NAME',
      indo: 'NAMA PEMEGANG KIP (KARTU INDONESIA PINTAR)',
      toggle: true,
      required: false,
    },
    { english: 'Home Phone Number', indo: 'Nomor Telepon Rumah', toggle: true, required: false },
    { english: 'Cellular Number', indo: 'Nomor Handphone', toggle: true, required: false },
    { english: 'Full Address', indo: 'Alamat Lengkap', toggle: true, required: false },
    { english: 'NEIGHBOURHOOD NUMBER', indo: 'NOMOR RUKUN TETANGGA', toggle: true, required: false },
    { english: 'HAMLET NUMBER', indo: 'NO RUKUN WARGA', toggle: true, required: false },
    { english: 'Province', indo: 'Provinsi', toggle: true, required: false },
    { english: 'Regency', indo: 'Kabupaten/Kota', toggle: true, required: false },
    { english: 'Village', indo: 'Kelurahan', toggle: true, required: false },
    { english: 'Sub District', indo: 'Kecamatan', toggle: true, required: false },
    { english: 'Postcode', indo: 'Kode Pos', toggle: true, required: false },
  ];

  isSectionAllHidden(from: number, to: number): boolean {
    for (let i = from; i <= to && i < this.formSetting.length; i++) {
      if (this.formSetting[i]['toggle']) return false;
    }
    return true;
  }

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
  allowedFileTypes = [...pureImageFileTypes];

  files = [];
  customQuestion = [];

  heading = null;

  currentStudentIndex = 0;

  constructor(
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private localStorageService: LocalStorageService,
    private admissionService: AdmissionService,
    public authService: AuthService,
  ) {}

  ngOnInit(): void {
    this.heading = 'Discount Proof';
    this.localStorageService.getItem(this.localStorageName).subscribe((item) => {
      this.candidateId = item;
      this.candidateMe();
    });
    this.enableSiblingForm = this.authService.userPermission[PERMISSION_ADMISSION_REGISTRATION_SIBLING];
    this.initStudentForm();
    this.initParamForm();
    this.onPushStudent();
    this.initTotalStudent();
    this.candidateMe();
    this.me();
    if (this.studentsForm) {
      for (const [key, value] of this.studentsForm.entries()) {
        // @ts-ignore
        if ('toggle' in value) this.formSetting[key].toggle = value.toggle;
        // @ts-ignore
        if ('required' in value) this.formSetting[key].required = value.required;
        if ('custom_question_registration_id' in value) {
          this.customQuestion.push(value);
        }
      }
    }
  }

  onToggleFormArray(event, index, type) {
    this.formSetting[index][type] = event;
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

    this.subscription.me = this.authService
      .check('custom-registration-form-add-custom-student-profile-form')
      .subscribe((res) => {
        if (res.status) {
          this.profile = res.data;
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.ref.detectChanges();
      });
  }

  patchValue(): void {}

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
      enroll_school_level_id: new FormControl(
        { value: student ? student.enroll_school_level_id : null, disabled: true },
        Validators.required,
      ),
      enroll_school_location_id: new FormControl(
        { value: student ? student.enroll_school_location_id : null, disabled: true },
        Validators.required,
      ),
      batch_id: new FormControl({ value: student ? student.batch_id : null, disabled: true }, Validators.required),
      enroll_year_level_id: new FormControl(
        { value: student ? student.enroll_year_level_id : null, disabled: true },
        Validators.required,
      ),
      origin_school: new FormControl(
        { value: student ? student.origin_school : null, disabled: true },
        Validators.required,
      ),
      candidate_name: new FormControl(
        { value: student ? student.candidate_name : null, disabled: true },
        Validators.required,
      ),
      gender: new FormControl({ value: student ? student.gender : null, disabled: true }, Validators.required),
      place_of_birth: new FormControl(
        { value: student ? student.place_of_birth : null, disabled: true },
        Validators.required,
      ),
      date_of_birth: new FormControl(
        { value: student ? student.date_of_birth : null, disabled: true },
        Validators.required,
      ),
      birth_certification_number: new FormControl({
        value: student ? student.birth_certification_number : null,
        disabled: true,
      }),
      religion_id: new FormControl(
        { value: student ? student.religion_id : null, disabled: true },
        Validators.required,
      ),
      nationality_id: new FormControl({ value: 109, disabled: true }),
      identification_number: new FormControl({ value: student ? student.identification_number : null, disabled: true }),
      passport_number: new FormControl({ value: student ? student.passport_number : null, disabled: true }),
      passport_expiry_date: new FormControl({ value: student ? student.expiry_date : null, disabled: true }),
      living_with: new FormControl({ value: student ? student.living_with : null, disabled: true }),
      child_status: new FormControl({ value: student ? student.child_status : null, disabled: true }),
      child_order: new FormControl({ value: student ? student.child_order : null, disabled: true }),
      number_of_child: new FormControl({ value: student ? student.number_of_child : null, disabled: true }),
      transport_to_school: new FormControl({ value: student ? student.transport_to_school : null, disabled: true }),
      distance_to_school: new FormControl({ value: student ? student.distance_to_school : null, disabled: true }),
      estimated_time_to_school: new FormControl({
        value: student ? student.estimated_time_to_school : null,
        disabled: true,
      }),
      special_conditions: new FormControl({ value: student ? student.special_conditions : null, disabled: true }),
      kks_number: new FormControl({ value: student ? student.kks_number : null, disabled: true }),
      kps_pkh_number: new FormControl({ value: student ? student.kps_kph_number : null, disabled: true }),
      kps_kph_receiver: new FormControl({ value: student ? student.kps_kph_receiver : null, disabled: true }),
      kip_receiver: new FormControl({ value: student ? student.kip_receiver : null, disabled: true }),
      kip_number: new FormControl({ value: student ? student.kip_number : null, disabled: true }),
      kip_holder_name: new FormControl({ value: student ? student.kip_holder_name : null, disabled: true }),
      phone_number: new FormControl({ value: student ? student.phone_number : null, disabled: true }, [
        Validators.pattern(/^(^\+62|62|^08)(\d{3,4}-?){2}\d{2,4}$/),
      ]),
      cellular_number: new FormControl({ value: student ? student.cellular_number : null, disabled: true }, [
        Validators.pattern(/^(^\+62|62|^08)(\d{3,4}-?){2}\d{2,4}$/),
      ]),
      address: new FormControl({ value: student ? student.address : null, disabled: true }),
      neighbourhood_number: new FormControl({ value: student ? student.neighbourhood_number : null, disabled: true }),
      hamlet_number: new FormControl({ value: student ? student.hamlet_number : null, disabled: true }),
      urban_village: new FormControl({ value: student ? student.urban_village : null, disabled: true }),
      sub_district: new FormControl({ value: student ? student.sub_district : null, disabled: true }),
      postal_code: new FormControl({ value: student ? student.postal_code : null, disabled: true }),
      discount_proof: new FormControl({ value: student ? student.discount_proof : null, disabled: true }),
      discount_id: new FormControl({ value: student ? student.discount_id : [], disabled: true }),
      date_of_birth_label: new FormControl(
        { value: student ? moment(new Date(student.date_of_birth)).format('MMM, DD YYYY') : null, disabled: true },
        Validators.required,
      ),
      passport_expiry_date_label: new FormControl({
        value: student ? moment(new Date(student.passport_expiry_date)).format('MMM, DD YYYY') : null,
        disabled: true,
      }),
      timer: new FormControl({ value: 0, disabled: true }),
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

  checkSameAddress(checked: boolean) {
    this.sameAddress = checked;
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
    this.onNext.emit([{ formSetting: this.formSetting, customQuestion: this.customQuestion }]);
    // this.onNext.emit([this.formSetting]);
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
    }
  }

  onTabChange(event: any): void {
    const tabTitle: string = event?.tabTitle || '';
    const match = tabTitle.match(/^Student (\d+)/);
    if (match) {
      this.currentStudentIndex = +match[1] - 1;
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
      }
    }, 50);
  }

  onClickAddCustomQuestion(): void {
    this.customQuestion.push({
      question: '',
      additional_category_id: null,
    });
  }

  onClickRemoveCustomQuestion(index: number): void {
    this.customQuestion.splice(index, 1);
  }

  onChangeCategory(event, index): void {
    if (event) {
      this.customQuestion[index] = {
        question: event.category_desc,
        additional_category_id: event.additional_category_id,
      };
    } else {
      this.customQuestion[index] = {
        question: '',
        additional_category_id: null,
      };
    }

    this.ref.detectChanges();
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

    this.subscription.submit = this.admissionService.candidateExternalCreate(this.registrationForm.value).subscribe(
      (res) => {
        if (res.status) {
          this.toastr.success('Success Add New External Candidate', 'Success');
          let path = '';
          if (this.profile.roles.includes('SUPERADMIN')) {
            // path = `/pages/admission/candidate/information/${res.data.candidates[0].candidate_id}/profile`;
            path = `/pages/admission/candidate-v2/information-v2/${res.data.candidates[0].candidate_id}/profile`;
          } else {
            // path = '/pages/admission/information/profile';
            path = '/pages/admission/information-v2/profile';
          }
          this.router.navigate([path], { relativeTo: this.route });
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.submit = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.submit = false;
        this.ref.detectChanges();
      },
    );
  }
}
