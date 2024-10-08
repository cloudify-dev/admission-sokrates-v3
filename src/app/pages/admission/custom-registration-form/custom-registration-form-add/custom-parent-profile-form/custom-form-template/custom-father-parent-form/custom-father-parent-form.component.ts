import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  Output,
  EventEmitter,
  Input,
  ChangeDetectorRef,
} from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import * as moment from 'moment';
import { NbToastrService } from '@nebular/theme';
import { code } from '../../../../../../../@core/data/code';
import { GeneralService } from '../../../../../../../@core/api/general.service';

@Component({
  selector: 'skr-custom-father-parent-form',
  templateUrl: './custom-father-parent-form.component.html',
  styleUrls: ['./custom-father-parent-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CustomFatherParentFormComponent implements OnInit {
  @Input()
  primaryContact: any = null;

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

  formSetting = [
    {english: 'Father Name', indo: 'Nama Ayah', toggle: true, required: true, force: true},
    {english: 'Cellular Number', indo: 'Nomor Handphone', toggle: true, required: true, force: true},
    {english: 'Full Address', indo: 'Alamat Lengkap', toggle: true, required: true, force: true},
    {english: 'Religion', indo: 'Agama', toggle: true, required: false},
    {english: 'Place of Birth', indo: 'Tempat Lahir', toggle: true, required: false},
    {english: 'Date of Birth', indo: 'Tanggal Lahir', toggle: true, required: false},
    {english: 'Nationality', indo: 'Kebanggasan', toggle: true, required: false},
    {english: 'Nationality ID', indo: 'Nomor Induk Kependudukan', toggle: true, required: false},
    {english: 'Passport Number', indo: 'Nomor Passport', toggle: true, required: false},
    {english: 'Passport Expiry Date', indo: 'Tanggal Kedaluwarsa Passport', toggle: true, required: false},
    {english: 'Education', indo: 'Pendidikan', toggle: true, required: false},
    {english: 'Home Phone Number', indo: 'Nomor Telepon Rumah', toggle: true, required: false},
    {english: 'Province', indo: 'Provinsi', toggle: true, required: false},
    {english: 'Regency', indo: 'Kabupaten/Kota', toggle: true, required: false},
    {english: 'Sub District', indo: 'Kecamatan', toggle: true, required: false},
    {english: 'Village', indo: 'Kelurahan', toggle: true, required: false},
    {english: 'Postcode', indo: 'Kode Pos', toggle: true, required: false},
    {english: 'Company', indo: 'Perusahaan', toggle: true, required: false},
    {english: 'Job Title', indo: 'Pekerjaan', toggle: true, required: false},
    {english: 'Salary Range', indo: 'Kisaran Upah', toggle: true, required: false},
  ];

  constructor() {}

  ngOnInit(): void {}

  checkForm(type) {
    if (type === 'address') {
      return this.formSetting.slice(12, 16).some((form) => form.toggle);
    } else if (type === 'employment') {
      return this.formSetting.slice(17, 19).some((form) => form.toggle);
    }
  }

  onToggleFormArray(event, index, type) {
    this.formSetting[index][type] = event;
  }

  onClickNext(): void {
    this.onNext.emit(this.formSetting);
  }
}
