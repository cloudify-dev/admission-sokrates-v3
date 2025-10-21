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
import { GeneralService } from '../../../../../../../../../@core/api/general.service';
import { NbToastrService } from '@nebular/theme';
import { code } from '../../../../../../../../../@core/data/code';

@Component({
  selector: 'skr-father-parent-form',
  templateUrl: './father-parent-form.component.html',
  styleUrls: ['./father-parent-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FatherParentFormComponent implements OnInit {
  @Input()
  primaryContact: any = null;

  @Output()
  onNext = new EventEmitter();

  @Output()
  onPrev = new EventEmitter();

  salaryRanges = [
    { salary_range: '< Rp 1.000.000' },
    { salary_range: 'Rp 1.000.000 - Rp. 3.000.000' },
    { salary_range: 'Rp 3.000.000 - Rp. 5.000.000' },
    { salary_range: '> Rp. 5.000.000' },
  ];

  educations = [
    { education: 'None' },
    { education: 'SD' },
    { education: 'SMP' },
    { education: 'SMA' },
    { education: 'D3' },
    { education: 'D4/S1' },
    { education: 'S2' },
    { education: 'S3' },
  ];

  loading = {
    page: false,
    provinces: false,
  };

  saving = {
    page: false,
  };

  fatherForm: FormGroup;
  error = null;
  skipForm = false;
  provinces = [];
  subscriber = null;
  clientUuid: string | null = null;
  clientName: string | null = null;

  constructor(
    private generalService: GeneralService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.initForm(this.primaryContact);
    this.loadClientData();
  }

  loadClientData(): void {
    this.clientUuid = localStorage.getItem('client.uuid');
    this.clientName = localStorage.getItem('client.name');
    this.ref.detectChanges();
  }

  initForm(isPrimary: any = null) {
    if (isPrimary === 'Father') {
      this.fatherForm = new FormGroup({
        parent_name: new FormControl(null, Validators.required),
        cellular_number: new FormControl(null, [
          Validators.required,
          Validators.pattern(/^(^\+62|62|^08)(\d{3,4}-?){2}\d{2,4}$/),
        ]),
        address: new FormControl(null, Validators.required),
        religion_id: new FormControl(null),
        place_of_birth: new FormControl(null),
        date_of_birth: new FormControl(null),
        nationality_id: new FormControl(109),
        identification_number: new FormControl(null),
        passport_number: new FormControl(null),
        passport_expiry_date: new FormControl(null),
        kitas_number: new FormControl(null),
        kitas_expiry_date: new FormControl(null),
        education: new FormControl(null),
        phone_number: new FormControl(null, [
          Validators.pattern(/^(?:\+62|\(0\d{2,3}\)|0)\s?(?:361|8[17]\s?\d?)?(?:[ -]?\d{3,4}){2,3}$/),
        ]),
        neighbourhood_number: new FormControl(null),
        hamlet_number: new FormControl(null),
        province_id: new FormControl(null),
        regency_id: new FormControl(null),
        subdistrict_id: new FormControl(null),
        village_id: new FormControl(null),
        urban_village: new FormControl(null),
        sub_district: new FormControl(null),
        postal_code: new FormControl(null),
        employment_company: new FormControl(null),
        job_title: new FormControl(null),
        salary_range: new FormControl(null),
        date_of_birth_label: new FormControl(null),
        passport_expiry_date_label: new FormControl(null),
        nationality_name: new FormControl(null),
      });
    } else {
      this.fatherForm = new FormGroup({
        parent_name: new FormControl(null),
        cellular_number: new FormControl(null, [Validators.pattern(/^(^\+62|62|^08)(\d{3,4}-?){2}\d{2,4}$/)]),
        address: new FormControl(null),
        religion_id: new FormControl(null),
        place_of_birth: new FormControl(null),
        date_of_birth: new FormControl(null),
        nationality_id: new FormControl(109),
        identification_number: new FormControl(null),
        passport_number: new FormControl(null),
        passport_expiry_date: new FormControl(null),
        kitas_number: new FormControl(null),
        kitas_expiry_date: new FormControl(null),
        education: new FormControl(null),
        phone_number: new FormControl(null, [Validators.pattern(/^(\+62|62|0)([2-7]|9)\d(\d)?[2-9](\d){6,7}$/)]),
        neighbourhood_number: new FormControl(null),
        hamlet_number: new FormControl(null),
        province_id: new FormControl(null),
        regency_id: new FormControl(null),
        subdistrict_id: new FormControl(null),
        village_id: new FormControl(null),
        urban_village: new FormControl(null),
        sub_district: new FormControl(null),
        postal_code: new FormControl(null),
        employment_company: new FormControl(null),
        job_title: new FormControl(null),
        salary_range: new FormControl(null),
        date_of_birth_label: new FormControl(null),
        passport_expiry_date_label: new FormControl(null),
        nationality_name: new FormControl(null),
      });
    }
  }

  onChangeProvince(item: any): void {
    this.fatherForm.controls['province_id'].setValue(item ? +item.province_id : null);

    this.fatherForm.controls['regency_id'].setValue(null);
    this.fatherForm.controls['subdistrict_id'].setValue(null);
    this.fatherForm.controls['sub_district'].setValue(null);
    this.fatherForm.controls['village_id'].setValue(null);
    this.fatherForm.controls['urban_village'].setValue(null);
  }

  onChangeRegency(item: any): void {
    this.fatherForm.controls['regency_id'].setValue(item ? +item.regency_id : null);

    this.fatherForm.controls['subdistrict_id'].setValue(null);
    this.fatherForm.controls['sub_district'].setValue(null);
    this.fatherForm.controls['village_id'].setValue(null);
    this.fatherForm.controls['urban_village'].setValue(null);
  }

  onChangeSubdistrict(item: any): void {
    this.fatherForm.controls['subdistrict_id'].setValue(item ? +item.subdistrict_id : null);
    this.fatherForm.controls['sub_district'].setValue(item ? item.subdistrict_name : null);

    this.fatherForm.controls['village_id'].setValue(null);
    this.fatherForm.controls['urban_village'].setValue(null);
  }

  onChangeVillage(item: any): void {
    this.fatherForm.controls['village_id'].setValue(item ? +item.village_id : null);
    this.fatherForm.controls['urban_village'].setValue(item ? item.village_name : null);
  }

  onChangeNationality(item): void {
    this.fatherForm.controls['nationality_id'].setValue(item ? +item.nationality_id : null);
  }

  onChangeReligion(item): void {
    this.fatherForm.controls['religion_id'].setValue(item ? +item.religion_id : null);
  }

  checkSkipForm(checked: boolean) {
    this.skipForm = checked;
  }

  onCheckDateChange(tag, item): void {
    if (tag === 'date-of-birth') {
      this.fatherForm.controls['date_of_birth'].markAsTouched();
      this.fatherForm.controls['date_of_birth'].setValue(moment(new Date(item)));
      this.fatherForm.controls['date_of_birth_label'].setValue(moment(new Date(item)).format('MMM DD, YYYY'));
    } else if (tag === 'passport-expiry-date') {
      this.fatherForm.controls['passport_expiry_date'].markAsTouched();
      this.fatherForm.controls['passport_expiry_date'].setValue(moment(new Date(item)));
      this.fatherForm.controls['passport_expiry_date_label'].setValue(moment(new Date(item)).format('MMM DD, YYYY'));
    }
  }

  onClickNext(): void {
    this.onNext.emit(this.fatherForm.value);
  }

  onClickPrev(): void {
    this.onPrev.emit(null);
  }
}
