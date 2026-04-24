import {
  Component,
  EventEmitter,
  OnInit,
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
import { PERMISSION_ADMISSION_REGISTRATION_SIBLING } from '../../../../../../../@core/data/permissions';
import { AdmissionService } from '../../../../../../../@core/api/admission.service';
import { ActivatedRoute, Router } from '@angular/router';
import { LocalStorageService } from '../../../../../../../@core/utils/local-storage.service';

@Component({
  selector: 'skr-student-profile-register-ppdb-form',
  templateUrl: './student-profile-register-ppdb-form.component.html',
  styleUrls: ['./student-profile-register-ppdb-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentProfileRegisterPpdbFormComponent implements OnInit, OnDestroy {
  private readonly STORAGE_KEY = 'student_profile_register_ppdb_form_draft';
  private formSubscription: any;
  @Input()
  registrationForm: FormGroup = null;

  @Input()
  totalChildren: any = null;

  @Input()
  profile: any = null;

  @Input()
  candidateProfile: any = null;

  @Input()
  candidateId: any = null;

  @Input()
  formSettings: any = [];

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();
  @Input()
  primary: any = null;

  @Input()
  parentData: any = null;

  @Input()
  isAddCandidateMode = false;

  village = null;
  subdistrict = null;

  localStorageName = 'client.admission_candidate_profile';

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

  isSectionVisible(from: number, to: number): boolean {
    for (let i = from; i <= to && i < this.formSetting.length; i++) {
      if (this.formSetting[i]['toggle']) return true;
    }
    return false;
  }

  isSectionRequired(from: number, to: number): boolean {
    for (let i = from; i <= to && i < this.formSetting.length; i++) {
      if (this.formSetting[i]['toggle'] && this.formSetting[i]['required']) return true;
    }
    return false;
  }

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
  delayTime = 0;
  currentStudentIndex = 0;

  batches = [];
  customQuestions = [];

  constructor(
    private academicService: AcademicService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private localStorageService: LocalStorageService,
    private admissionService: AdmissionService,
    public authService: AuthService,
  ) {}

  ngOnInit(): void {
    this.localStorageService.getItem(this.localStorageName).subscribe((item) => {
      this.candidateId = item;
    });
    this.enableSiblingForm = this.authService.userPermission[PERMISSION_ADMISSION_REGISTRATION_SIBLING];
    this.initStudentForm();
    this.initParamForm();
    this.onPushStudent();
    this.initTotalStudent();

    if (this.formSettings) {
      for (const [key, value] of this.formSettings.entries()) {
        // @ts-ignore
        if ('toggle' in value) this.formSetting[key].toggle = value.toggle;
        // @ts-ignore
        if ('required' in value) this.formSetting[key].required = value.required;
      }
      this.addValidators();
      this.customQuestions = this.formSettings.slice(37, this.formSettings.length);
      for (const q of this.customQuestions) {
        const controlName = `question_${q.custom_question_registration_id}`;
        const studentsArray = this.studentForm.get('students') as FormArray;
        for (let t = 0; t < this.totalChildren; t++) {
          const studentGroup = studentsArray.at(t) as FormGroup;
          studentGroup.addControl(controlName, new FormControl(''));
        }
      }
      this.ref.detectChanges();
    }

    if (this.isAddCandidateMode) {
      localStorage.removeItem(this.STORAGE_KEY);
    } else {
      this.restoreFormData();
    }
    this.setupAutoSave();
  }

  addValidators() {
    for (let i = 0; i < this.onGetStudent().length; i++) {
      const formGroup = this.onGetStudent().at(i) as FormGroup;

      for (const [key, value] of this.formSetting.entries()) {
        const controlKeys = Object.keys(formGroup.controls);
        if (value.toggle) {
          if (value.required) {
            formGroup.get(controlKeys[key]).setValidators(Validators.required);
            formGroup.get(controlKeys[key]).updateValueAndValidity();
          }
        }
      }
    }
  }

  patchValue(): void {
    if (this.isAddCandidateMode) {
      return;
    }

    if (this.candidateProfile && this.candidateProfile.candidate && this.candidateProfile.candidate.gender) {
      if (this.candidateProfile.candidate.gender === 'MALE') {
        this.candidateProfile.candidate.gender = 'M';
      } else if (this.candidateProfile.candidate.gender === 'FEMALE') {
        this.candidateProfile.candidate.gender = 'F';
      } else {
        this.candidateProfile.candidate.gender = null;
      }
    }

    this.onGetStudent()
      .at(0)
      .patchValue({
        batch_id: this.candidateProfile ? this.candidateProfile.candidate.batch_id : null,
        candidate_name: this.candidateProfile ? this.candidateProfile.candidate.candidate_name : null,
        cellular_number: this.candidateProfile ? this.candidateProfile.candidate.phone_number : null,
        enroll_school_level_id: this.candidateProfile ? this.candidateProfile.candidate.enroll_school_level_id : null,
        enroll_school_location_id: this.candidateProfile
          ? this.candidateProfile.candidate.enroll_school_location_id
          : null,
        enroll_year_level_id: this.candidateProfile ? this.candidateProfile.candidate.enroll_year_level_id : null,
        origin_school: this.candidateProfile ? this.candidateProfile.candidate.origin_school : null,
        gender: this.candidateProfile.candidate.gender,
        place_of_birth: this.candidateProfile ? this.candidateProfile.candidate.place_of_birth : null,
        date_of_birth: this.candidateProfile ? this.candidateProfile.candidate.date_of_birth : null,
        birth_certification_number: this.candidateProfile
          ? this.candidateProfile.candidate.birth_certification_number
          : null,
        religion_id: this.candidateProfile ? this.candidateProfile.candidate.religion_id : null,
        nationality_id: this.candidateProfile ? this.candidateProfile.candidate.nationality_id : null,
        identification_number: this.candidateProfile ? this.candidateProfile.candidate.identification_number : null,
        passport_number: this.candidateProfile ? this.candidateProfile.candidate.passport_number : null,
        passport_expiry_date: this.candidateProfile ? this.candidateProfile.candidate.passport_expiry_date : null,
        living_with: this.candidateProfile ? this.candidateProfile.candidate.living_with : null,
        child_status: this.candidateProfile ? this.candidateProfile.candidate.child_status : null,
        child_order: this.candidateProfile ? this.candidateProfile.candidate.child_order : null,
        number_of_child: this.candidateProfile ? this.candidateProfile.candidate.number_of_child : null,
        transport_to_school: this.candidateProfile ? this.candidateProfile.candidate.transport_to_school : null,
        distance_to_school: this.candidateProfile ? this.candidateProfile.candidate.distance_to_school : null,
        estimated_time_to_school: this.candidateProfile
          ? this.candidateProfile.candidate.estimated_time_to_school
          : null,
        special_conditions: this.candidateProfile ? this.candidateProfile.candidate.special_conditions : null,
        kks_number: this.candidateProfile ? this.candidateProfile.candidate.kks_number : null,
        kps_kph_receiver: this.candidateProfile ? this.candidateProfile.candidate.kps_kph_receiver : null,
        kps_pkh_number: this.candidateProfile ? this.candidateProfile.candidate.kps_kph_number : null,
        kip_receiver: this.candidateProfile ? this.candidateProfile.candidate.kip_receiver : null,
        kip_number: this.candidateProfile ? this.candidateProfile.candidate.kip_number : null,
        kip_holder_name: this.candidateProfile ? this.candidateProfile.candidate.kip_holder_name : null,
        phone_number: this.candidateProfile ? this.candidateProfile.candidate.phone_number : null,
        address: this.candidateProfile ? this.candidateProfile.candidate.address : null,
        neighbourhood_number: this.candidateProfile ? this.candidateProfile.candidate.neighbourhood_number : null,
        hamlet_number: this.candidateProfile ? this.candidateProfile.candidate.hamlet_number : null,
        province_id: this.candidateProfile ? this.candidateProfile.candidate.province_id : null,
        regency_id: this.candidateProfile ? this.candidateProfile.candidate.regency_id : null,
        village_id: this.candidateProfile ? this.candidateProfile.candidate.village_id : null,
        subdistrict_id: this.candidateProfile ? this.candidateProfile.candidate.subdistrict_id : null,
        postal_code: this.candidateProfile ? this.candidateProfile.candidate.postal_code : null,
        urban_village: this.candidateProfile ? this.candidateProfile.candidate.urban_village : null,
        sub_district: this.candidateProfile ? this.candidateProfile.candidate.sub_district : null,
        date_of_birth_label:
          this.candidateProfile && this.candidateProfile.candidate.date_of_birth
            ? moment(new Date(this.candidateProfile.candidate.date_of_birth)).format('MMM DD, YYYY')
            : null,
        passport_expiry_date_label:
          this.candidateProfile && this.candidateProfile.candidate.passport_expiry_date
            ? moment(new Date(this.candidateProfile.candidate.passport_expiry_date)).format('MMM DD, YYYY')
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

    this.patchValue();
  }

  onNewStudent(student: any = null): FormGroup {
    return new FormGroup({
      enroll_school_level_id: new FormControl(student ? student.enroll_school_level_id : null, Validators.required),
      enroll_year_level_id: new FormControl(student ? student.enroll_year_level_id : null, Validators.required),
      origin_school: new FormControl(student ? student.origin_school : null, Validators.required),
      candidate_name: new FormControl(student ? student.candidate_name : null, Validators.required),
      gender: new FormControl(null, Validators.required),
      place_of_birth: new FormControl(student ? student.place_of_birth : null, Validators.required),
      date_of_birth: new FormControl(student ? student.date_of_birth : null, Validators.required),
      birth_certification_number: new FormControl(student ? student.birth_certification_number : null),
      religion_id: new FormControl(student ? student.religion_id : null, Validators.required),
      nationality_id: new FormControl(109),
      identification_number: new FormControl(student ? student.identification_number : null),
      passport_number: new FormControl(student ? student.passport_number : null),
      passport_expiry_date: new FormControl(student ? student.passport_expiry_date : null),
      living_with: new FormControl(student ? student.living_with : null),
      child_status: new FormControl(student ? student.child_status : null),
      child_order: new FormControl(student ? student.child_order : null),
      number_of_child: new FormControl(student ? student.number_of_child : null),
      transport_to_school: new FormControl(student ? student.transport_to_school : null),
      distance_to_school: new FormControl(student ? student.distance_to_school : null),
      estimated_time_to_school: new FormControl(student ? student.estimated_time_to_school : null),
      special_conditions: new FormControl(student ? student.special_conditions : null),
      kks_number: new FormControl(student ? student.kks_number : null),
      kps_kph_receiver: new FormControl(student ? student.kps_kph_receiver : null),
      kps_pkh_number: new FormControl(student ? student.kps_kph_number : null),
      kip_receiver: new FormControl(student ? student.kip_receiver : null),
      kip_number: new FormControl(student ? student.kip_number : null),
      kip_holder_name: new FormControl(student ? student.kip_holder_name : null),
      phone_number: new FormControl(student ? student.phone_number : null, [
        // Validators.pattern(/^(\+62|62|0)([2-7]|9)\d(\d)?[2-9](\d){6,7}$/),
      ]),
      cellular_number: new FormControl(student ? student.cellular_number : null, [
        Validators.pattern(/^(^\+62|62|^08)(\d{3,4}-?){2}\d{2,4}$/),
      ]),
      address: new FormControl(student ? student.address : null),
      neighbourhood_number: new FormControl(student ? student.neighbourhood_number : null),
      hamlet_number: new FormControl(student ? student.hamlet_number : null),
      province_id: new FormControl(null),
      regency_id: new FormControl(null),
      village_id: new FormControl(null),
      subdistrict_id: new FormControl(null),
      postal_code: new FormControl(student ? student.postal_code : null),
      urban_village: new FormControl(null),
      sub_district: new FormControl(student ? student.sub_district : null),
      batch_id: new FormControl(student ? student.batch_id : null, Validators.required),
      enroll_school_location_id: new FormControl(
        student ? student.enroll_school_location_id : null,
        Validators.required,
      ),

      date_of_birth_label: new FormControl(
        student && student.date_of_birth ? moment(new Date(student.date_of_birth)).format('MMM DD, YYYY') : null,
        Validators.required,
      ),
      passport_expiry_date_label: new FormControl(
        student && student.passport_expiry_date
          ? moment(new Date(student.passport_expiry_date)).format('MMM DD, YYYY')
          : null,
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

  onChangeBatch(item, index: number): void {
    this.onGetStudent()
      .at(index)
      .get('batch_id')
      .setValue(item ? +item.batch_id : null);
  }

  onChangeYearLevel(index, item): void {
    this.onGetStudent().at(index).get('enroll_year_level_id').markAsTouched();
    this.onGetStudent()
      .at(index)
      .get('enroll_year_level_id')
      .setValue(item ? item.year_level_id : null);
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
      .at(index)
      .get('province_id')
      .setValue(item ? +item.province_id : null);
  }

  onChangeRegency(item: any, index: number): void {
    this.onGetStudent()
      .at(index)
      .get('regency_id')
      .setValue(item ? +item.regency_id : null);
  }

  onChangeSubdistrict(item: any, index: number): void {
    this.onGetStudent()
      .at(index)
      .get('subdistrict_id')
      .setValue(item ? +item.subdistrict_id : null);
  }

  onChangeVillage(item: any, index: number): void {
    this.onGetStudent()
      .at(index)
      .get('village_id')
      .setValue(item ? +item.village_id : null);
  }

  checkSameAddress(checked: boolean, studentFormIndex) {
    this.sameAddress = checked;
    if (this.sameAddress) {
      this.village = this.parentData.village_id ? this.parentData.village_id : null;
      this.subdistrict = this.parentData.subdistrict_id ? this.parentData.subdistrict_id : null;
      this.onGetStudent()
        .at(studentFormIndex)
        .get('neighbourhood_number')
        .setValue(this.parentData.neighbourhood_number ? this.parentData.neighbourhood_number : null);
      this.onGetStudent().at(studentFormIndex).get('village_id').setValue(this.village);
      this.onGetStudent().at(studentFormIndex).get('subdistrict_id').setValue(this.subdistrict);
      this.onGetStudent()
        .at(studentFormIndex)
        .get('address')
        .setValue(this.parentData.address ? this.parentData.address : null);
      this.onGetStudent()
        .at(studentFormIndex)
        .get('postal_code')
        .setValue(this.parentData.postal_code ? this.parentData.postal_code : null);
    } else {
      this.onGetStudent().at(studentFormIndex).get('neighbourhood_number').setValue(null);
      // this.onGetStudent().at(index).get('village_id').setValue(null);
      // this.onGetStudent().at(index).get('subdistrict_id').setValue(null);
      this.onGetStudent().at(studentFormIndex).get('address').setValue(null);
      this.onGetStudent().at(studentFormIndex).get('postal_code').setValue(null);
    }

    const formGroup = this.onGetStudent().at(studentFormIndex) as FormGroup;

    for (const [key, value] of this.formSetting.entries()) {
      const controlKeys = Object.keys(formGroup.controls);
      if (
        checked === true &&
        (key === 29 || key === 30 || key === 31 || key === 32 || key === 33 || key === 34 || key === 35 || key === 36)
      ) {
        formGroup.get(controlKeys[key]).clearValidators();
        formGroup.get(controlKeys[key]).updateValueAndValidity();
      } else {
        if (value.toggle) {
          if (value.required) {
            formGroup.get(controlKeys[key]).setValidators(Validators.required);
            formGroup.get(controlKeys[key]).updateValueAndValidity();
          }
        }
      }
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
    }
  }

  onTabChange(event: any): void {
    const tabTitle: string = event.tabTitle || '';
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
        document.body.scrollTop = 0;
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 50);
  }

  onSubmit(): void {
    this.registrationForm.get('student_profile').setValue(this.studentForm.value);

    if (this.subscription.submit) {
      this.subscription.submit.unsubscribe();
    }

    this.loading.submit = true;

    const data = {
      candidate_id: this.candidateId,
      candidate_status: this.candidateProfile.status,
      ...this.registrationForm.value,
    };

    const apiCall = this.isAddCandidateMode
      ? this.admissionService.candidateExternalRegisterCandidateRole(data)
      : this.admissionService.candidateExternalRegisterPpdbCreate(data);

    this.subscription.submit = apiCall.subscribe(
      (res) => {
        if (res.status) {
          // Clear localStorage setelah submit berhasil
          localStorage.removeItem('father_parent_register_ppdb_form_draft');
          localStorage.removeItem('mother_parent_register_ppdb_form_draft');
          localStorage.removeItem('guardian_parent_register_ppdb_form_draft');
          localStorage.removeItem('student_profile_register_ppdb_form_draft');
          localStorage.removeItem('sibling_profile_register_ppdb_form_draft');
          // tslint:disable-next-line:no-console
          console.log('[AutoSave PPDB] All form drafts cleared after successful submission');

          this.toastr.success('Success Add New External Candidate', 'Success');
          let path = '';
          if (this.profile.roles.includes('SUPERADMIN')) {
            path = `/pages/admission/candidate-v2/information-v2/${res.data.candidates[0].candidate_id}/profile`;
          } else {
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
    console.log('[AutoSave Student PPDB] Form data saved');
  }

  private restoreFormData(): void {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        const savedData = JSON.parse(saved);
        if (savedData && savedData.formData) {
          // tslint:disable-next-line:no-console
          console.log('[AutoRestore Student PPDB] Restoring form data (deep merge overlay)');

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

          const merged = this.deepMergeOverlay(this.studentForm.value, formData);
          this.studentForm.patchValue(merged, { emitEvent: false });
          this.ref.detectChanges();
        }
      }
    } catch (error) {
      console.error('[AutoRestore Student PPDB] Error:', error);
    }
  }

  private deepMergeOverlay(base: any, overlay: any): any {
    if (!overlay) return base;
    if (!base) return overlay;

    if (Array.isArray(base) && Array.isArray(overlay)) {
      const result = [...base];
      for (let i = 0; i < overlay.length; i++) {
        if (i < result.length) {
          result[i] = this.deepMergeOverlay(result[i], overlay[i]);
        }
      }
      return result;
    }

    if (typeof base === 'object' && typeof overlay === 'object') {
      const result = { ...base };
      for (const key of Object.keys(overlay)) {
        const overlayVal = overlay[key];
        if (overlayVal === null || overlayVal === undefined || overlayVal === '') {
          continue;
        }
        if (typeof overlayVal === 'object' && !Array.isArray(overlayVal) && !(overlayVal instanceof Date)) {
          result[key] = this.deepMergeOverlay(result[key] || {}, overlayVal);
        } else if (Array.isArray(overlayVal)) {
          result[key] = this.deepMergeOverlay(result[key] || [], overlayVal);
        } else {
          result[key] = overlayVal;
        }
      }
      return result;
    }

    return overlay;
  }
}
