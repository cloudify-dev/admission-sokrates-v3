import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Input,
  Output,
  EventEmitter,
  ViewChild,
  SimpleChanges,
  OnChanges,
} from '@angular/core';
import { NbToastrService } from '@nebular/theme';
import { AdmissionService } from '../../api/admission.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { code } from '../../data/code';
import { AuthService } from '../../api/auth.service';
import { TenantService } from '../../api/tenant.service';
import { StudentDataService } from '../../api/student-data.service';
import swal from 'sweetalert2';

@Component({
  selector: 'skr-admission-candidate-generate-nis',
  templateUrl: './admission-candidate-generate-nis.component.html',
  styleUrls: ['./admission-candidate-generate-nis.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdmissionCandidateGenerateNisComponent implements OnInit, OnChanges {
  @ViewChild('modalGenerateNis') modalGenerateNis: any;

  @Input() academicYear = null;
  @Input() schoolLevelId = null;
  @Input() schoolLocationId = null;
  @Input() schoolLocationName = null;
  @Input() batchId = null;
  @Input() open = false;
  @Input() currentStatus = 'nis_waiting';

  @Output() close = new EventEmitter();

  FIRSTNAME_SECONDNAME = 'firstname_secondname';

  loading = {
    list: false,
    submit: false,
    username: false,
    nis: false,
    me: false,
    generateNisPreview: false,
  };

  subscription = {
    list: null,
    submit: null,
    username: null,
    nis: null,
    me: null,
    generateNisPreview: null,
  };

  years = [
    `Current Year (4 Char - ${new Date().getFullYear()})`,
    `Current Year (2 Char - ${new Date().getFullYear().toString().substr(2, 3)})`,
    `Academic Year`,
  ];

  modalRef;
  candidateForm: FormGroup;

  allCandidateChecked = false;

  candidates = [];

  generatedPassword = null;
  selectedCandidates = [];

  placeholder = {
    username: null,
    password: null,
  };

  keys = null;

  constructor(
    private toastr: NbToastrService,
    private admissionService: AdmissionService,
    private authService: AuthService,
    private tenantService: TenantService,
    private studentService: StudentDataService,
    private modal: NgbModal,
    private ref: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.open && changes.open.currentValue) {
      this.initCandidateForm();
      this.me();
      this.getCandidates();
      this.initModal();
      this.getMaximumNis();

      this.selectedCandidates = [];
      this.allCandidateChecked = false;
    }
  }

  me(): void {
    this.authService.check('candidate-generate-nis').subscribe(
      (res) => {
        if (res.status) {
          this.getTenantSettings(res.data.tenant_uuid);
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

  getTenantSettings(tenantUuid: string): void {
    this.tenantService
      .getTenantSettings({
        tenant_uuid: tenantUuid,
        keys: ['generate_username', 'generate_password', 'generate_nis', 'generate_password_custom'],
      })
      .subscribe(
        (res) => {
          if (res.status) {
            this.keys = res.data;
            const generateUsername = this.keys.find((i) => i.key === 'generate_username');
            const generatePassword = this.keys.find((i) => i.key === 'generate_password');
            this.generatedPassword = generatePassword.value;
            this.candidateForm.get('generate_username').get('username').setValue(generateUsername.value);
            if (generateUsername.value === 'firstname_secondname') {
              this.placeholder.username = 'Firstname and Secondname (ex: firstname_secondname)';

              this.candidateForm.get('generate_username').get('username').disable();
              this.candidateForm.get('generate_username').get('by_school').disable();
            } else {
              this.placeholder.username = 'Custom';
              this.candidateForm.get('generate_username').get('username').setValue(null);
              this.candidateForm.get('generate_username').get('username').enable();
              this.candidateForm.get('generate_username').get('by_school').enable();
              this.getMaximumUsername();
            }

            if (generatePassword.value === 'birthdate') {
              this.placeholder.password = 'Date of Birth (ex: 17 Aug 1945 = 170845)';
            } else if (generatePassword.value === 'standard') {
              this.placeholder.password = 'password';
            } else if (generatePassword.value === 'custom') {
              this.placeholder.password = this.keys.find((i) => i.key === 'generate_password_custom').value || null;
              this.generatedPassword = this.keys.find((i) => i.key === 'generate_password_custom').value || null;
            }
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

  closeModal(): void {
    this.modal.dismissAll();
    this.close.emit(true);
  }

  initModal(): void {
    this.modalRef = this.modal.open(this.modalGenerateNis, {
      size: 'xl',
      centered: true,
      backdrop: 'static',
      keyboard: false,
    });
  }

  initCandidateForm(): void {
    this.candidateForm = new FormGroup({
      generate_format: new FormControl(true, Validators.required),
      setting_format: new FormGroup({
        year: new FormGroup({
          position: new FormControl(null),
          year: new FormControl(`Current Year (4 Char - ${new Date().getFullYear()})`),
          academic_year: new FormControl(null),
        }),
        join_date: new FormGroup({
          position: new FormControl(null),
          join_date: new FormControl(null),
        }),
        serial_number: new FormGroup({
          position: new FormControl(null),
          serial_number: new FormControl(null),
        }),
        start_number: new FormGroup({
          position: new FormControl(null, Validators.required),
          start_number: new FormControl(null, Validators.required),
        }),
      }),
      custom_format: new FormGroup({
        format: new FormControl(null),
      }),
      generate_username: new FormGroup({
        by_school: new FormControl(false),
        username_label: new FormControl(null),
        username: new FormControl(null),
      }),
      generate_data: new FormControl(false),
      generate_password_label: new FormControl({ value: null, disabled: true }),
      generate_password: new FormControl(null),
      join_date: new FormControl(null),
    });
  }

  clearForm(): void {
    this.candidateForm.reset();
    this.candidateForm.get('setting_format').reset();
    this.candidateForm.get('custom_format').reset();
    this.candidateForm.get('generated_username').reset();
    this.candidateForm.get('setting_format').get('year').reset();
    this.candidateForm.get('setting_format').get('join_date').reset();
    this.candidateForm.get('setting_format').get('serial_number').reset();
    this.candidateForm.get('setting_format').get('start_number').reset();
  }

  onCheckFormat(item): void {
    if (!item) {
      this.setCustomFormatValidators();
      this.clearSettingFormatValidators();
      return;
    }

    this.setSettingFormatValidators();
    this.clearCustomFormatValidators();
  }

  getCandidates(): void {
    this.candidates = [];
    if (this.subscription.list) {
      this.subscription.list.unsubscribe();
    }

    this.loading.list = true;
    this.subscription.list = this.admissionService
      .candidateFilteredByStatus({
        academic_year: this.academicYear,
        school_level_id: this.schoolLevelId,
        school_location_id: this.schoolLocationId,
        batch_id: this.batchId,
        current_status: this.currentStatus,
      })
      .subscribe(
        (res) => {
          if (res.status) {
            this.candidates = res.data;
            this.candidates.forEach((i) => (i.checked = false));
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.list = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.list = false;
          this.ref.detectChanges();
        },
      );
  }

  onCheckAllCandidate(item): void {
    this.candidates.forEach((i) => (i.checked = item));
    this.selectedCandidates = this.candidates.filter((i) => i.checked === true);
    this.allCandidateChecked = this.candidates.length === this.candidates.filter((i) => i.checked === true).length;
    if (this.selectedCandidates.length > 0) {
      this.selectedCandidates.forEach((i) => {
        i.generated_nis = null;
        i.generated_username = null;
      });
    }
  }

  onCheckCandidate(item, index: number): void {
    this.candidates[index].checked = item;
    this.selectedCandidates = this.candidates.filter((i) => i.checked === true);
    this.allCandidateChecked = this.candidates.length === this.candidates.filter((i) => i.checked === true).length;
    if (this.selectedCandidates.length > 0) {
      this.selectedCandidates.forEach((i) => {
        i.generated_nis = null;
        i.generated_username = null;
      });
    }
  }

  onChangeAcademicYear(item): void {
    this.getSettingFormatFormGroup()
      .get('year')
      .get('academic_year')
      .setValue(item ? item.academic_year : null);
  }

  validateStepOrder(): Array<number> {
    const settingFormat = this.candidateForm.get('setting_format').value;

    const positions = Object.entries(settingFormat)
      .filter(([, value]) => value['position'])
      .map(([, value]) => value['position']);

    return positions.filter((item, index) => positions.indexOf(item) !== index);
  }

  onClickGenerateData(): void {
    if (this.validateStepOrder().length > 0) {
      swal.fire({
        title: 'Warning!',
        text: `Duplicated positions ${this.validateStepOrder().join(', ')} !`,
        icon: 'warning',
        confirmButtonColor: '#3085d6',
        confirmButtonText: 'OK',
      });
      return;
    }

    this.candidateForm.controls['generate_data'].setValue(true);

    this.candidateForm.controls['join_date'].clearValidators();
    this.candidateForm.controls['join_date'].updateValueAndValidity();

    this.candidateForm.controls['join_date'].setValidators(Validators.required);
    const format = this.candidateForm.controls['generate_format'].value;
    if (format) {
      this.generateSettingFormat();
      return;
    }

    this.generateCustomFormat();
  }

  getSettingFormatFormGroup(): FormGroup {
    return this.candidateForm.get('setting_format') as FormGroup;
  }

  generateSettingFormat(): void {
    const settingFormat = this.candidateForm.controls['setting_format'].value;

    const formats = [
      settingFormat.year,
      settingFormat.join_date,
      settingFormat.serial_number,
      settingFormat.start_number,
    ];

    const positions = Object.entries(settingFormat)
      .filter(([, value]) => value['position'])
      .map(([, value]) => value['position']);

    const uniqueSortedPositions = [...new Set(positions)].sort();

    let startNumber = null;

    const convertedFormats = formats
      .map((i) => {
        let value = null;
        if (i.join_date) {
          const joinDate = new Date(i.join_date);
          const year = joinDate.getFullYear().toString().substr(2, 3);
          const month = (joinDate.getMonth() + 1).toString();
          const date = joinDate.getDate();
          value = `${date}${month.length > 1 ? month : '0' + month}${year}`;
        } else if (i.serial_number) {
          value = i.serial_number;
        } else if (i.start_number) {
          startNumber = i.start_number;
          value = null;
        } else if (i.year) {
          if (i.year === `Current Year (4 Char - ${new Date().getFullYear()})`) {
            value = new Date().getFullYear();
          } else if (i.year === `Current Year (2 Char - ${new Date().getFullYear().toString().substr(2, 3)})`) {
            value = new Date().getFullYear().toString().substr(2, 3);
          } else {
            value = i.academic_year;
          }
        }
        return {
          position: i.position,
          value: value,
        };
      })
      .filter((i) => i.position !== null);

    let result = '';

    for (let i = 0; i < uniqueSortedPositions.length; i++) {
      const filteredConvertedFormats = convertedFormats.filter((item) => item.position === uniqueSortedPositions[i]);
      if (filteredConvertedFormats.length > 1) {
        result += filteredConvertedFormats[filteredConvertedFormats.length - 1].value;
      } else {
        const index = convertedFormats.findIndex((item) => item.position === uniqueSortedPositions[i]);
        if (index !== -1) {
          result += convertedFormats[index].value;
        }
      }
    }

    let username = this.candidateForm.get('generate_username').get('username').value;
    let usernameStartNumber = 0;

    if (username === this.FIRSTNAME_SECONDNAME) {
      let names = this.selectedCandidates.map((i) => i.candidate_name);
      const uniqueNames = names.filter((v, i, a) => a.indexOf(v) === i);

      usernameStartNumber = 0;

      names = names.map((name) => {
        const splitedName = name.split(' ');
        return splitedName.length < 2 ? name : `${splitedName[0]}_${splitedName[1]}`;
      });

      const finalNames = [];

      uniqueNames.forEach((i) => {
        const duplicatedNames = names.filter((j) => j === i);
        if (duplicatedNames.length > 1) {
          finalNames.push(
            ...duplicatedNames.map((j) => {
              // check string leng
              const splitedName = j.split(' ');
              return splitedName.length < 2
                ? `${j}_${++usernameStartNumber}`
                : `${splitedName[0]}_${splitedName[1]}_${++usernameStartNumber}`;
            }),
          );

          usernameStartNumber = 0;
        } else {
          const splitedName = i.split(' ');
          const finalName = splitedName.length < 2 ? i : `${splitedName[0]}_${splitedName[1]}`;
          finalNames.push(finalName);
        }
      });

      for (let i = 0; i < this.selectedCandidates.length; i++) {
        this.selectedCandidates[i].generated_nis = result.replace(null, startNumber);
        startNumber++;
        this.selectedCandidates[i].generated_username = finalNames[i];
      }
    } else {
      for (let i = 0; i < this.selectedCandidates.length; i++) {
        this.selectedCandidates[i].generated_nis = result.replace(null, startNumber);
        startNumber++;

        if (username) {
          this.selectedCandidates[i].generated_username = username;
          username++;
        }
      }
    }
  }

  generateCustomFormat(): void {
    let username = this.candidateForm.get('generate_username').get('username').value;
    let usernameStartNumber = 0;
    let customFormat = this.candidateForm.get('custom_format').get('format').value;

    if (username === this.FIRSTNAME_SECONDNAME) {
      let names = this.selectedCandidates.map((i) => i.candidate_name);
      const uniqueNames = names.filter((v, i, a) => a.indexOf(v) === i);

      usernameStartNumber = 0;

      names = names.map((name) => {
        const splitedName = name.split(' ');
        return splitedName.length < 2 ? name : `${splitedName[0]}_${splitedName[1]}`;
      });

      const finalNames = [];

      uniqueNames.forEach((i) => {
        const duplicatedNames = names.filter((j) => j === i);
        if (duplicatedNames.length > 1) {
          finalNames.push(
            ...duplicatedNames.map((j) => {
              // check string leng
              const splitedName = j.split(' ');
              return splitedName.length < 2
                ? `${j}_${++usernameStartNumber}`
                : `${splitedName[0]}_${splitedName[1]}_${++usernameStartNumber}`;
            }),
          );

          usernameStartNumber = 0;
        } else {
          const splitedName = i.split(' ');
          const finalName = splitedName.length < 2 ? i : `${splitedName[0]}_${splitedName[1]}`;
          finalNames.push(finalName);
        }
      });

      for (let i = 0; i < this.selectedCandidates.length; i++) {
        this.selectedCandidates[i].generated_nis = isNaN(+customFormat) ? customFormat + (i + 1) : customFormat++;
        this.selectedCandidates[i].generated_username = finalNames[i];
      }
    } else {
      // number format

      for (let i = 0; i < this.selectedCandidates.length; i++) {
        this.selectedCandidates[i].generated_nis = isNaN(+customFormat) ? customFormat + (i + 1) : customFormat++;

        if (username) {
          this.selectedCandidates[i].generated_username = username;
          username++;
        }
      }
    }

    this.getNisPreview();
  }

  async onGenerateNis(): Promise<void> {
    if (this.subscription.submit) {
      this.subscription.submit.unsubscribe();
    }

    this.loading.submit = true;
    const temp = this.selectedCandidates;

    // const observable = await this.admissionService.candidateGenerateNis({
    const observable = await this.admissionService.candidateGenerateNisMonolith({
      join_date: this.candidateForm.value.join_date,
      candidates: temp
        .filter((i) => i.checked === true)
        .map((item) => {
          return {
            ...item,
            gender: item.gender ? (item.gender === 'MALE' ? 'M' : 'F') : null,
            generated_password: this.generatedPassword,
          };
        }),
    });

    this.subscription.submit = observable.subscribe(
      (res) => {
        if (res.error === 0) {
          const result = res.result;

          if (result.status === true) {
            // this.toastr.success('Successfully generated NIS', code.success.success);

            swal.fire({
              title: 'Success',
              html: '<div>Successfully generated NIS</div>',
              icon: 'success',
              confirmButtonColor: '#3085d6',
              allowOutsideClick: false,
              allowEscapeKey: false,
            });

            this.closeModal();
          } else {
            // ini error di microservice
            // this.candidateForm.controls['generate_data'].setValue(false);
            // this.candidateForm.controls['join_date'].setValue(null);
            // this.candidateForm.controls['join_date'].clearValidators();
            // this.candidateForm.controls['join_date'].updateValueAndValidity();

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
        } else {
          // ini error di horizon (SIS)
          swal.fire({
            title: 'Error',
            html: `<div>${res.message}</div>`,
            icon: 'error',
            confirmButtonColor: '#3085d6',
            allowOutsideClick: false,
            allowEscapeKey: false,
          });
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

  setSettingFormatValidators(): void {
    this.candidateForm.get('setting_format').get('year').get('position').setValidators(Validators.required);
    this.candidateForm.get('setting_format').get('year').get('year').setValidators(Validators.required);

    this.candidateForm.get('setting_format').get('join_date').get('position').setValidators(Validators.required);
    this.candidateForm.get('setting_format').get('join_date').get('join_date').setValidators(Validators.required);

    this.candidateForm.get('setting_format').get('serial_number').get('position').setValidators(Validators.required);
    this.candidateForm
      .get('setting_format')
      .get('serial_number')
      .get('serial_number')
      .setValidators(Validators.required);

    this.candidateForm.get('setting_format').get('start_number').get('position').setValidators(Validators.required);
    this.candidateForm.get('setting_format').get('start_number').get('start_number').setValidators(Validators.required);
  }

  clearSettingFormatValidators(): void {
    // YEAR
    // this.candidateForm.get('setting_format').get('year').get('position').setValue(`Current Year (4 Char - ${new Date().getFullYear()})`);
    // this.candidateForm.get('setting_format').get('year').get('position').clearValidators();
    // this.candidateForm.get('setting_format').get('year').get('position').updateValueAndValidity();

    // this.candidateForm.get('setting_format').get('year').get('year').setValue(null);
    // this.candidateForm.get('setting_format').get('year').get('year').clearValidators();
    // this.candidateForm.get('setting_format').get('year').get('year').updateValueAndValidity();

    // JOIN DATE
    // this.candidateForm.get('setting_format').get('join_date').get('position').setValue(null);
    // this.candidateForm.get('setting_format').get('join_date').get('position').clearValidators();
    // this.candidateForm.get('setting_format').get('join_date').get('position').updateValueAndValidity();

    // this.candidateForm.get('setting_format').get('join_date').get('join_date').setValue(null);
    // this.candidateForm.get('setting_format').get('join_date').get('join_date').clearValidators();
    // this.candidateForm.get('setting_format').get('join_date').get('join_date').updateValueAndValidity();

    // SERIAL NUMBER
    // this.candidateForm.get('setting_format').get('serial_number').get('position').setValue(null);
    // this.candidateForm.get('setting_format').get('serial_number').get('position').clearValidators();
    // this.candidateForm.get('setting_format').get('serial_number').get('position').updateValueAndValidity();

    // this.candidateForm.get('setting_format').get('serial_number').get('serial_number').setValue(null);
    // this.candidateForm.get('setting_format').get('serial_number').get('serial_number').clearValidators();
    // this.candidateForm.get('setting_format').get('serial_number').get('serial_number').updateValueAndValidity();

    // START NUMBER
    // this.candidateForm.get('setting_format').get('start_number').get('position').setValue(null);
    this.candidateForm.get('setting_format').get('start_number').get('position').clearValidators();
    this.candidateForm.get('setting_format').get('start_number').get('position').updateValueAndValidity();

    // this.candidateForm.get('setting_format').get('start_number').get('start_number').setValue(null);
    this.candidateForm.get('setting_format').get('start_number').get('start_number').clearValidators();
    this.candidateForm.get('setting_format').get('start_number').get('start_number').updateValueAndValidity();
  }

  setCustomFormatValidators(): void {
    // this.candidateForm.get('custom_format').get('format').setValidators(Validators.required);
  }

  clearCustomFormatValidators(): void {
    // this.getMaximumNis();
    // this.candidateForm.get('custom_format').get('format').setValue(null);
    this.candidateForm.get('custom_format').get('format').clearValidators();
    this.candidateForm.get('custom_format').get('format').updateValueAndValidity();
  }

  getMaximumNis(): void {
    if (this.subscription.nis) {
      this.subscription.nis.unsubscribe();
    }

    this.loading.nis = true;
    this.subscription.nis = this.studentService
      .getMaximumDataMonolith({
        all: false,
        data: 'nis',
        school_location_ids: [this.schoolLocationId].filter(Boolean),
      })
      .subscribe(
        (res) => {
          if (!res.error) {
            this.candidateForm
              .get('custom_format')
              .get('format')
              .setValue(res.result[this.schoolLocationName || 'NIS']);
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.nis = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.nis = false;
          this.ref.detectChanges();
        },
      );
  }

  getMaximumUsername(): void {
    if (this.subscription.username) {
      this.subscription.username.unsubscribe();
    }

    const generateUsernameBySchool = this.candidateForm.get('generate_username').get('by_school').value;

    this.loading.username = true;
    this.subscription.username = this.studentService
      .getMaximumDataMonolith({
        all: true,
        data: 'username',
        school_location_ids: generateUsernameBySchool ? [this.schoolLocationId].filter(Boolean) : [],
      })
      .subscribe(
        (res) => {
          if (!res.error) {
            this.candidateForm
              .get('generate_username')
              .get('username')
              .setValue(res.result['Username'] || null);
            // this.candidateForm.get('generate_username').get('username_label').setValue(res.result['Username'] || null);
            // this.candidateForm.get('custom_format').get('format').setValue(res.data.Username || null);
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.username = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.username = false;
          this.ref.detectChanges();
        },
      );
  }

  getNisPreview(): void {
    this.loading.generateNisPreview = true;

    if (this.subscription.generateNisPreview) {
      this.subscription.generateNisPreview.unsubscribe();
    }

    this.subscription.generateNisPreview = this.admissionService
      .getGeneratedNisPreview({
        candidates: this.selectedCandidates.map((i) => ({
          candidate_id: i.candidate_id,
          candidate_name: i.candidate_name,
          generated_nis: this.candidateForm.get('custom_format').get('format').value,
        })),
      })
      .subscribe(
        (res) => {
          if (res.status) {
            // check kalau semua nis generatedny sama kayak ad di form, skipp
            if (res.data.some((i) => i.generated_nis !== this.candidateForm.get('custom_format').get('format').value)) {
              this.selectedCandidates = this.selectedCandidates.map((i) => {
                const preview = res.data.find((j) => j.candidate_id === i.candidate_id);
                return {
                  ...i,
                  generated_nis: preview ? preview.generated_nis : null,
                };
              });
            }
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.generateNisPreview = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.generateNisPreview = false;
          this.ref.detectChanges();
        },
      );
  }
}
