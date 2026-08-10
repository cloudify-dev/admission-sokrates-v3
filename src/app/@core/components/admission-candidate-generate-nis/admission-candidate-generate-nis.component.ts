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
import { TranslateService } from '@ngx-translate/core';
import { debounceTime } from 'rxjs/operators';

@Component({
  selector: 'skr-admission-candidate-generate-nis',
  templateUrl: './admission-candidate-generate-nis.component.html',
  styleUrls: ['./admission-candidate-generate-nis.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdmissionCandidateGenerateNisComponent implements OnInit, OnChanges {
  @ViewChild('modalGenerateNis') modalGenerateNis: any;
  @ViewChild('modalGenerateNisProgress') modalGenerateNisProgress: any;

  progressModalRef;

  academicYear = null;
  schoolLevelId = null;
  schoolLocationId = null;
  schoolLocationName = null;
  batchId = null;
  @Input() open = false;
  @Input() currentStatus = 'nis_waiting';

  @Output() close = new EventEmitter();

  search: FormControl = new FormControl(null);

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
    search: null,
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

  generateNisProgress = {
    current: 0,
    total: 0,
  };

  get generateNisProgressPercent(): number {
    if (!this.generateNisProgress.total) {
      return 0;
    }
    return Math.round((this.generateNisProgress.current / this.generateNisProgress.total) * 100);
  }

  constructor(
    private toastr: NbToastrService,
    private admissionService: AdmissionService,
    private authService: AuthService,
    private tenantService: TenantService,
    private studentService: StudentDataService,
    private modal: NgbModal,
    private ref: ChangeDetectorRef,
    private translate: TranslateService,
  ) {}

  ngOnInit(): void {
    this.filter();
  }

  filter(): void {
    if (this.subscription.search) {
      this.subscription.search.unsubscribe();
    }
    this.subscription.search = this.search.valueChanges.pipe(debounceTime(1000)).subscribe((res) => {
      if (this.academicYear) {
        this.getCandidates();
      }
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.open && changes.open.currentValue) {
      this.initCandidateForm();
      this.me();
      if (this.academicYear) {
        this.getCandidates();
      }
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
    this.resetGenerateState();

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
        search: this.search.value,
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
    this.resetGenerateState();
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
    this.resetGenerateState();
  }

  private resetGenerateState(): void {
    this.candidateForm.controls['generate_data'].setValue(false);
    this.candidateForm.controls['join_date'].setValue(null);
    this.candidateForm.controls['join_date'].clearValidators();
    this.candidateForm.controls['join_date'].updateValueAndValidity();
  }

  onChangeAcademicYear(item: any): void {
    this.academicYear = item ? item.academic_year_val : null;
    this.ref.detectChanges();
  }

  onChangeAcademicYearGenerateFormatTrue(item: any): void {
    this.getSettingFormatFormGroup()
      .get('year')
      .get('academic_year')
      .setValue(item ? item.academic_year_val : null);
    this.ref.detectChanges();
  }

  onChangeSchoolLevelAndLocation(item: any): void {
    this.schoolLevelId = item ? item.school_level_id : null;
    this.schoolLocationId = item ? item.school_location_id : null;
    this.schoolLocationName = item ? item.school_location_name : null;
    this.ref.detectChanges();

    if (this.academicYear) {
      this.getCandidates();
    }
  }

  onChangeBatch(item: any): void {
    this.batchId = item ? item.batch_id : null;
    this.ref.detectChanges();

    if (this.academicYear) {
      this.getCandidates();
    }
  }

  validateStepOrder(): Array<number> {
    const settingFormat = this.candidateForm.get('setting_format').value;

    const positions = Object.entries(settingFormat)
      .filter(([, value]) => value['position'])
      .map(([, value]) => value['position']);

    return positions.filter((item, index) => positions.indexOf(item) !== index);
  }

  canGenerate(): boolean {
    if (this.selectedCandidates.length === 0) {
      return false;
    }
    const isSettingFormat = this.candidateForm.controls['generate_format'].value;
    if (isSettingFormat) {
      const sf = this.candidateForm.get('setting_format');
      return sf.valid;
    }
    return true;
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
    this.candidateForm.controls['join_date'].setValue(null);
    this.candidateForm.controls['join_date'].updateValueAndValidity();

    this.candidateForm.controls['join_date'].setValidators(Validators.required);
    this.candidateForm.controls['join_date'].updateValueAndValidity();

    const format = this.candidateForm.controls['generate_format'].value;
    if (format) {
      this.generateSettingFormat();
    } else {
      this.generateCustomFormat();
    }

    this.ref.detectChanges();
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

  readonly GENERATE_NIS_CHUNK_SIZE = 15;

  private chunkArray<T>(items: T[], size: number): T[][] {
    const chunks: T[][] = [];
    for (let i = 0; i < items.length; i += size) {
      chunks.push(items.slice(i, i + size));
    }
    return chunks;
  }

  async onGenerateNis(): Promise<void> {
    if (this.subscription.submit) {
      this.subscription.submit.unsubscribe();
    }

    const checkedCandidates = this.selectedCandidates.filter((i) => i.checked === true);

    if (checkedCandidates.length === 0) {
      this.toastr.danger(
        this.translate.instant('other.menu_admission.candidate.generate_nis.no_candidate_selected'),
        code.error.error,
      );
      return;
    }

    const hasMissingGeneratedData = checkedCandidates.some(
      (i) => !i.generated_nis || !i.generated_username,
    );

    if (hasMissingGeneratedData) {
      this.toastr.danger(
        this.translate.instant('other.menu_admission.candidate.generate_nis.missing_generated_data'),
        code.error.error,
      );
      return;
    }

    this.loading.submit = true;

    const candidates = this.selectedCandidates
      .filter((i) => i.checked === true)
      .map((item) => {
        return {
          ...item,
          gender: item.gender ? (item.gender === 'MALE' ? 'M' : 'F') : null,
          generated_password: this.generatedPassword,
        };
      });

    const chunks = this.chunkArray(candidates, this.GENERATE_NIS_CHUNK_SIZE);

    this.generateNisProgress = { current: 1, total: chunks.length };

    if (chunks.length > 1) {
      this.progressModalRef = this.modal.open(this.modalGenerateNisProgress, {
        size: 'sm',
        centered: true,
        backdrop: 'static',
        keyboard: false,
      });
    }

    this.ref.detectChanges();

    const t = (key: string, params?: any) =>
      this.translate.instant(`other.menu_admission.candidate.generate_nis.${key}`, params);

    const mergedResult = {
      status: true,
      message: null,
      success_batches: 0,
      failed_batches: 0,
      success_results: [],
      failed_results: [],
    };

    let hardError = false;

    for (const chunk of chunks) {
      try {
        const observable = await this.admissionService.candidateGenerateNisMonolith({
          join_date: this.candidateForm.value.join_date,
          candidates: chunk,
        });

        const res: any = await observable.toPromise();

        if (res.error === 0) {
          const result = res.result;
          mergedResult.status = mergedResult.status && result.status === true;
          mergedResult.success_batches += result.success_batches || 0;
          mergedResult.failed_batches += result.failed_batches || 0;
          if (result.success_results) {
            mergedResult.success_results.push(...result.success_results);
          }
          if (result.failed_results) {
            mergedResult.failed_results.push(...result.failed_results);
          }
          if (result.status !== true && !mergedResult.message) {
            mergedResult.message = result.message;
          }
        } else {
          hardError = true;
          if (!mergedResult.message) {
            mergedResult.message = res.message;
          }
          mergedResult.status = false;
          mergedResult.failed_batches += chunk.length;
        }
      } catch (err) {
        hardError = true;
        if (!mergedResult.message) {
          mergedResult.message = code.error.internal_server_error;
        }
        mergedResult.status = false;
        mergedResult.failed_batches += chunk.length;
      }

      this.generateNisProgress = { ...this.generateNisProgress, current: this.generateNisProgress.current + 1 };
      this.ref.detectChanges();
    }

    this.loading.submit = false;
    this.generateNisProgress = { current: 0, total: 0 };

    if (this.progressModalRef) {
      this.progressModalRef.close();
      this.progressModalRef = null;
    }

    const hasFailedResults = mergedResult.failed_results.length > 0 || hardError;
    const hasSuccessResults = mergedResult.success_results.length > 0;

    if (mergedResult.status === true && !hasFailedResults) {
      swal.fire({
        title: t('success'),
        html: `<div>${t('successfully_generated_nis')}</div>`,
        icon: 'success',
        confirmButtonColor: '#3085d6',
        allowOutsideClick: false,
        allowEscapeKey: false,
      });
      this.closeModal();
    } else if (hasSuccessResults && hasFailedResults) {
      const failedHtml = this.buildFailedResultsHtml(mergedResult.failed_results, t);
      swal.fire({
        title: t('partial_success'),
        html:
          `<div style="text-align:left;">` +
          `<p style="color:#00d68f;font-weight:bold;">${t('success_generated_nis_for', {
            count: mergedResult.success_batches,
          })}</p>` +
          `<p style="color:#ff3d71;font-weight:bold;">${t('however_failed', {
            count: mergedResult.failed_batches,
          })}</p>` +
          failedHtml +
          `</div>`,
        icon: 'warning',
        confirmButtonColor: '#3085d6',
        allowOutsideClick: false,
        allowEscapeKey: false,
        width: '600px',
      });
      this.closeModal();
    } else {
      const failedHtml =
        mergedResult.failed_results.length > 0
          ? this.buildFailedResultsHtml(mergedResult.failed_results, t)
          : `<p>${mergedResult.message}</p>`;
      swal.fire({
        title: t('error'),
        html:
          `<div style="text-align:left;">` +
          (mergedResult.message ? `<p style="font-weight:bold;">${mergedResult.message}</p>` : '') +
          failedHtml +
          `</div>`,
        icon: 'error',
        confirmButtonColor: '#3085d6',
        allowOutsideClick: false,
        allowEscapeKey: false,
        width: '600px',
      });
    }

    this.ref.detectChanges();
  }

  private buildFailedResultsHtml(failedResults: any[], t: (key: string, params?: any) => string): string {
    let html = '';
    for (const batch of failedResults) {
      html += `<div style="margin-bottom:12px;border:1px solid #edf1f7;border-radius:4px;padding:10px;">`;
      html += `<p style="margin:0 0 6px 0;font-weight:bold;">${t('job_sequence')} ${
        batch.batch
      } <span style="color:#8f9bb3;font-weight:normal;">— ${batch.message}</span></p>`;
      if (batch.failed_candidates && batch.failed_candidates.length > 0) {
        html += `<table style="width:100%;border-collapse:collapse;font-size:0.85rem;">`;
        html += `<thead><tr style="background:#f7f9fc;"><th style="text-align:left;padding:4px 8px;border-bottom:1px solid #edf1f7;">${t(
          'candidate_name_column',
        )}</th><th style="text-align:left;padding:4px 8px;border-bottom:1px solid #edf1f7;">${t(
          'form_number_column',
        )}</th></tr></thead>`;
        html += `<tbody>`;
        for (const candidate of batch.failed_candidates) {
          html += `<tr><td style="padding:4px 8px;border-bottom:1px solid #edf1f7;">${
            candidate.candidate_name || '-'
          }</td><td style="padding:4px 8px;border-bottom:1px solid #edf1f7;">${candidate.form_number || '-'}</td></tr>`;
        }
        html += `</tbody></table>`;
      }
      html += `</div>`;
    }
    return html;
  }

  setSettingFormatValidators(): void {
    const fields = [
      ['year', 'position'],
      ['year', 'year'],
      ['join_date', 'position'],
      ['join_date', 'join_date'],
      ['serial_number', 'position'],
      ['serial_number', 'serial_number'],
      ['start_number', 'position'],
      ['start_number', 'start_number'],
    ];

    const sf = this.candidateForm.get('setting_format');
    fields.forEach(([group, field]) => {
      const control = sf.get(group).get(field);
      control.setValidators(Validators.required);
      control.updateValueAndValidity();
    });
  }

  clearSettingFormatValidators(): void {
    const sf = this.candidateForm.get('setting_format');

    ['year', 'join_date', 'serial_number', 'start_number'].forEach((group) => {
      const g = sf.get(group);
      Object.keys((g as FormGroup).controls).forEach((key) => {
        g.get(key).clearValidators();
        g.get(key).updateValueAndValidity();
      });
    });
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
