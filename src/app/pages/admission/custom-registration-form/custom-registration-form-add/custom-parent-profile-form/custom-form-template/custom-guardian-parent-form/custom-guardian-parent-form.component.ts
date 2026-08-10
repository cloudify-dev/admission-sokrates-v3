import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  Output,
  EventEmitter,
  Input,
  ChangeDetectorRef,
} from '@angular/core';
@Component({
  selector: 'skr-custom-guardian-parent-form',
  templateUrl: './custom-guardian-parent-form.component.html',
  styleUrls: ['./custom-guardian-parent-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CustomGuardianParentFormComponent implements OnInit {
  @Input()
  primaryContact: any = null;

  @Input()
  parentForm: any = null;

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

  formSetting = [
    { english: 'Guardian Name', indo: 'Nama Wali', toggle: true, required: true, force: true },
    { english: 'Gender', indo: 'Jenis Kelamin', toggle: true, required: true, force: true },
    { english: 'Cellular Number', indo: 'Nomor Handphone', toggle: true, required: true, force: true },
    { english: 'Full Address', indo: 'Alamat Lengkap', toggle: true, required: true, force: true },
    { english: 'Religion', indo: 'Agama', toggle: true, required: false },
    { english: 'Place of Birth', indo: 'Tempat Lahir', toggle: true, required: false },
    { english: 'Date of Birth', indo: 'Tanggal Lahir', toggle: true, required: false },
    { english: 'Nationality', indo: 'Kebanggasan', toggle: true, required: false },
    { english: 'Nationality ID', indo: 'Nomor Induk Kependudukan', toggle: true, required: false },
    { english: 'Passport Number', indo: 'Nomor Passport', toggle: true, required: false },
    { english: 'Passport Expiry Date', indo: 'Tanggal Kadaluwarsa Passport', toggle: true, required: false },
    { english: 'Education', indo: 'Pendidikan', toggle: true, required: false },
    { english: 'Home Phone Number', indo: 'Nomor Telepon Rumah', toggle: true, required: false },
    { english: 'Province', indo: 'Provinsi', toggle: true, required: false },
    { english: 'Regency', indo: 'Kabupaten/Kota', toggle: true, required: false },
    { english: 'Sub District', indo: 'Kecamatan', toggle: true, required: false },
    { english: 'Village', indo: 'Kelurahan', toggle: true, required: false },
    { english: 'Postcode', indo: 'Kode Pos', toggle: true, required: false },
    { english: 'Company', indo: 'Perusahaan', toggle: true, required: false },
    { english: 'Job Title', indo: 'Pekerjaan', toggle: true, required: false },
    { english: 'Salary Range', indo: 'Kisaran Upah', toggle: true, required: false },
  ];

  customQuestion = [];

  constructor(private ref: ChangeDetectorRef) {}

  ngOnInit(): void {
    if (this.parentForm) {
      for (const [key, value] of this.parentForm.entries()) {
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

  checkForm(type) {
    if (type === 'address') {
      return this.formSetting.slice(13, 17).some((form) => form.toggle);
    } else if (type === 'employment') {
      return this.formSetting.slice(18, 20).some((form) => form.toggle);
    }
  }

  isSectionAllHidden(from: number, to: number): boolean {
    for (let i = from; i <= to && i < this.formSetting.length; i++) {
      if (this.formSetting[i]['toggle']) return false;
    }
    return true;
  }

  onToggleFormArray(event, index, type) {
    this.formSetting[index][type] = event;
  }

  onClickNext(): void {
    this.onNext.emit({ formSetting: this.formSetting, customQuestion: this.customQuestion });
  }

  onClickPrev(): void {
    this.onPrev.emit(this.formSetting);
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
}
