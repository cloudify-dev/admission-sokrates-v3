import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { NbToastrService } from '@nebular/theme';
import { AdmissionService } from '../../../../../../@core/api/admission.service';
import { code } from '../../../../../../@core/data/code';

@Component({
  selector: 'skr-information-profile-parent-edit',
  templateUrl: './information-profile-parent-edit.component.html',
  styleUrls: ['./information-profile-parent-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InformationV2ProfileParentEditComponent implements OnInit {
  loading = {
    profile: false,
    save: false,
  };

  subscription = {
    profile: null,
    save: null,
  };

  error = null;

  parentForm: FormGroup;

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

  salaries = [
    { salary_range: '< Rp 1.000.000' },
    { salary_range: 'Rp 1.000.000 - Rp. 3.000.000' },
    { salary_range: 'Rp 3.000.000 - Rp. 5.000.000' },
    { salary_range: '> Rp. 5.000.000' },
  ];

  genders = [
    {
      label: 'Male',
      value: 'M',
    },
    {
      label: 'Female',
      value: 'F',
    },
  ];

  parents = {
    father: null,
    mother: null,
    guardian: null,
  };

  candidateId = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.getParams();
    this.initParentForm();
  }

  getParams(): void {
    this.route.params.subscribe((params) => {
      const candidateId = +params.candidate_id;
      candidateId ? this.getCandidateDetailById(candidateId) : this.getCandidateDetailByUuid();
    });
  }

  getCandidateDetailById(candidateId: number): void {
    if (this.subscription.profile) {
      this.subscription.profile.unsubscribe();
    }

    this.loading.profile = true;
    this.subscription.profile = this.admissionService.candidateDetail(candidateId).subscribe(
      (res) => {
        if (res.status) {
          this.candidateId = res.data.candidate.candidate_id;
          this.parents = res.data.parents;
          this.patchValue();
        } else {
          this.error = res.message;
          this.toastr.danger(this.error, code.error.error);
        }
        this.loading.profile = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error, code.error.error);
        this.loading.profile = false;
        this.ref.detectChanges();
      },
    );
  }

  getCandidateDetailByUuid(): void {
    if (this.subscription.profile) {
      this.subscription.profile.unsubscribe();
    }

    this.loading.profile = true;
    this.subscription.profile = this.admissionService.candidateMe().subscribe(
      (res) => {
        if (res.status) {
          this.candidateId = res.data.candidate.candidate_id;
          this.parents = res.data.parents;
          this.patchValue();
        } else {
          this.error = res.message;
          this.toastr.danger(this.error, code.error.error);
        }
        this.loading.profile = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error, code.error.error);
        this.loading.profile = false;
        this.ref.detectChanges();
      },
    );
  }

  initParentForm(): void {
    this.parentForm = new FormGroup({
      father: new FormGroup({
        email: new FormControl(null, [Validators.required, Validators.email]),
        parent_name: new FormControl(null, Validators.required),
        religion_id: new FormControl(null),
        place_of_birth: new FormControl(null),
        date_of_birth: new FormControl(null),
        identification_number: new FormControl(null),
        nationality_id: new FormControl(109),
        passport_number: new FormControl(null),
        passport_expiry_date: new FormControl(null),
        kitas_number: new FormControl(null),
        kitas_expiry_date: new FormControl(null),
        education: new FormControl(null),
        phone_number: new FormControl(null),
        cellular_number: new FormControl(null, Validators.required),
        address: new FormControl(null, Validators.required),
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
      }),
      mother: new FormGroup({
        email: new FormControl(null, [Validators.required, Validators.email]),
        parent_name: new FormControl(null, Validators.required),
        religion_id: new FormControl(null),
        place_of_birth: new FormControl(null),
        date_of_birth: new FormControl(null),
        identification_number: new FormControl(null),
        nationality_id: new FormControl(109),
        passport_number: new FormControl(null),
        passport_expiry_date: new FormControl(null),
        kitas_number: new FormControl(null),
        kitas_expiry_date: new FormControl(null),
        education: new FormControl(null),
        phone_number: new FormControl(null),
        cellular_number: new FormControl(null, Validators.required),
        address: new FormControl(null, Validators.required),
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
      }),
      guardian: new FormGroup({
        email: new FormControl(null, [Validators.email]),
        parent_name: new FormControl(null),
        gender: new FormControl(null),
        religion_id: new FormControl(null),
        place_of_birth: new FormControl(null),
        date_of_birth: new FormControl(null),
        identification_number: new FormControl(null),
        nationality_id: new FormControl(109),
        passport_number: new FormControl(null),
        passport_expiry_date: new FormControl(null),
        kitas_number: new FormControl(null),
        kitas_expiry_date: new FormControl(null),
        education: new FormControl(null),
        phone_number: new FormControl(null),
        cellular_number: new FormControl(null),
        address: new FormControl(null),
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
      }),
    });
  }

  patchValue(): void {
    if (this.parents.father) {
      this.parentForm.get('father').patchValue({
        email: this.parents.father ? this.parents.father.email : null,
        parent_name: this.parents.father ? this.parents.father.parent_name : null,
        religion_id: this.parents.father ? this.parents.father.religion_id : null,
        date_of_birth: this.parents.father.date_of_birth ? new Date(this.parents.father.date_of_birth) : null,
        place_of_birth: this.parents.father ? this.parents.father.place_of_birth : null,
        nationality_id: this.parents.father ? this.parents.father.nationality_id : null,
        identification_number: this.parents.father ? this.parents.father.identification_number : null,
        education: this.parents.father ? this.parents.father.education : null,
        address: this.parents.father ? this.parents.father.address : null,
        urban_village: this.parents.father ? this.parents.father.urban_village : null,
        sub_district: this.parents.father ? this.parents.father.sub_district : null,
        postal_code: this.parents.father ? this.parents.father.postal_code : null,
        employment_company: this.parents.father ? this.parents.father.employment_company : null,
        job_title: this.parents.father ? this.parents.father.job_title : null,
        salary_range: this.parents.father ? this.parents.father.salary_range : null,
        hamlet_number: this.parents.father ? this.parents.father.hamlet_number : null,
        province_id: this.parents.father ? this.parents.father.province_id : null,
        regency_id: this.parents.father ? this.parents.father.regency_id : null,
        subdistrict_id: this.parents.father ? this.parents.father.subdistrict_id : null,
        village_id: this.parents.father ? this.parents.father.village_id : null,
        cellular_number: this.parents.father ? this.parents.father.cellular_number : null,
        neighbourhood_number: this.parents.father ? this.parents.father.neighbourhood_number : null,
        kitas_expiry_date: this.parents.father.kitas_expiry_date
          ? new Date(this.parents.father.kitas_expiry_date)
          : null,
        kitas_number: this.parents.father ? this.parents.father.kitas_number : null,
        passport_expiry_date: this.parents.father.passport_expiry_date
          ? new Date(this.parents.father.passport_expiry_date)
          : null,
        passport_number: this.parents.father ? this.parents.father.passport_number : null,
        phone_number: this.parents.father ? this.parents.father.phone_number : null,
      });
    }
    if (this.parents.mother) {
      this.parentForm.get('mother').patchValue({
        email: this.parents.mother ? this.parents.mother.email : null,
        parent_name: this.parents.mother ? this.parents.mother.parent_name : null,
        religion_id: this.parents.mother ? this.parents.mother.religion_id : null,
        date_of_birth: this.parents.mother.date_of_birth ? new Date(this.parents.mother.date_of_birth) : null,
        place_of_birth: this.parents.mother ? this.parents.mother.place_of_birth : null,
        nationality_id: this.parents.mother ? this.parents.mother.nationality_id : null,
        identification_number: this.parents.mother ? this.parents.mother.identification_number : null,
        education: this.parents.mother ? this.parents.mother.education : null,
        address: this.parents.mother ? this.parents.mother.address : null,
        urban_village: this.parents.mother ? this.parents.mother.urban_village : null,
        sub_district: this.parents.mother ? this.parents.mother.sub_district : null,
        postal_code: this.parents.mother ? this.parents.mother.postal_code : null,
        employment_company: this.parents.mother ? this.parents.mother.employment_company : null,
        job_title: this.parents.mother ? this.parents.mother.job_title : null,
        salary_range: this.parents.mother ? this.parents.mother.salary_range : null,
        hamlet_number: this.parents.mother ? this.parents.mother.hamlet_number : null,
        province_id: this.parents.mother ? this.parents.mother.province_id : null,
        regency_id: this.parents.mother ? this.parents.mother.regency_id : null,
        subdistrict_id: this.parents.mother ? this.parents.mother.subdistrict_id : null,
        village_id: this.parents.mother ? this.parents.mother.village_id : null,
        cellular_number: this.parents.mother ? this.parents.mother.cellular_number : null,
        neighbourhood_number: this.parents.mother ? this.parents.mother.neighbourhood_number : null,
        kitas_expiry_date: this.parents.mother.kitas_expiry_date
          ? new Date(this.parents.mother.kitas_expiry_date)
          : null,
        kitas_number: this.parents.mother ? this.parents.mother.kitas_number : null,
        passport_expiry_date: this.parents.mother.passport_expiry_date
          ? new Date(this.parents.mother.passport_expiry_date)
          : null,
        passport_number: this.parents.mother ? this.parents.mother.passport_number : null,
        phone_number: this.parents.mother ? this.parents.mother.phone_number : null,
      });
    }
    if (this.parents.guardian) {
      this.parentForm.get('guardian').patchValue({
        email: this.parents.guardian ? this.parents.guardian.email : null,
        parent_name: this.parents.guardian ? this.parents.guardian.parent_name : null,
        gender: this.parents.guardian ? (this.parents.guardian.gender === 'FEMALE' ? 'F' : 'M') : null,
        religion_id: this.parents.guardian ? this.parents.guardian.religion_id : null,
        date_of_birth: this.parents.guardian.date_of_birth ? new Date(this.parents.guardian.date_of_birth) : null,
        place_of_birth: this.parents.guardian ? this.parents.guardian.place_of_birth : null,
        nationality_id: this.parents.guardian ? this.parents.guardian.nationality_id : null,
        identification_number: this.parents.guardian ? this.parents.guardian.identification_number : null,
        education: this.parents.guardian ? this.parents.guardian.education : null,
        address: this.parents.guardian ? this.parents.guardian.address : null,
        urban_village: this.parents.guardian ? this.parents.guardian.urban_village : null,
        sub_district: this.parents.guardian ? this.parents.guardian.sub_district : null,
        postal_code: this.parents.guardian ? this.parents.guardian.postal_code : null,
        employment_company: this.parents.guardian ? this.parents.guardian.employment_company : null,
        job_title: this.parents.guardian ? this.parents.guardian.job_title : null,
        salary_range: this.parents.guardian ? this.parents.guardian.salary_range : null,
        hamlet_number: this.parents.guardian ? this.parents.guardian.hamlet_number : null,
        province_id: this.parents.guardian ? this.parents.guardian.province_id : null,
        regency_id: this.parents.guardian ? this.parents.guardian.regency_id : null,
        subdistrict_id: this.parents.guardian ? this.parents.guardian.subdistrict_id : null,
        village_id: this.parents.guardian ? this.parents.guardian.village_id : null,
        cellular_number: this.parents.guardian ? this.parents.guardian.cellular_number : null,
        neighbourhood_number: this.parents.guardian ? this.parents.guardian.neighbourhood_number : null,
        kitas_expiry_date: this.parents.guardian.kitas_expiry_date
          ? new Date(this.parents.guardian.kitas_expiry_date)
          : null,
        kitas_number: this.parents.guardian ? this.parents.guardian.kitas_number : null,
        passport_expiry_date: this.parents.guardian.passport_expiry_date
          ? new Date(this.parents.guardian.passport_expiry_date)
          : null,
        passport_number: this.parents.guardian ? this.parents.guardian.passport_number : null,
        phone_number: this.parents.guardian ? this.parents.guardian.phone_number : null,
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['../../profile'], { relativeTo: this.route });
  }

  onSubmit(): void {
    if (this.subscription.save) {
      this.subscription.save.unsubscribe();
    }
    this.loading.save = true;
    this.subscription.save = this.admissionService
      .candidateParentUpdate(this.candidateId, this.parentForm.value)
      .subscribe(
        (res) => {
          if (res.status) {
            this.toastr.success(code.success.data_updated, code.success.success);
            this.onCancel();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.save = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.save = false;
          this.ref.detectChanges();
        },
      );
  }

  onChangeReligion(item, tag: string): void {
    this.parentForm
      .get(tag)
      .get('religion_id')
      .setValue(item ? +item.religion_id : null);
  }

  onChangeNationality(item, tag: string): void {
    this.parentForm
      .get(tag)
      .get('nationality_id')
      .setValue(item ? +item.nationality_id : null);
  }

  onChangeProvince(item: any, parentType: string): void {
    this.parentForm
      .get(parentType)
      .get('province_id')
      .setValue(item ? +item.province_id : null);

    this.parentForm.get(parentType).get('regency_id').setValue(null);
    this.parentForm.get(parentType).get('subdistrict_id').setValue(null);
    this.parentForm.get(parentType).get('sub_district').setValue(null);
    this.parentForm.get(parentType).get('village_id').setValue(null);
    this.parentForm.get(parentType).get('urban_village').setValue(null);
  }

  onChangeRegency(item: any, parentType: string): void {
    this.parentForm
      .get(parentType)
      .get('regency_id')
      .setValue(item ? +item.regency_id : null);

    this.parentForm.get(parentType).get('subdistrict_id').setValue(null);
    this.parentForm.get(parentType).get('sub_district').setValue(null);
    this.parentForm.get(parentType).get('village_id').setValue(null);
    this.parentForm.get(parentType).get('urban_village').setValue(null);
  }

  onChangeSubdistrict(item: any, parentType: string): void {
    this.parentForm
      .get(parentType)
      .get('subdistrict_id')
      .setValue(item ? +item.subdistrict_id : null);
    this.parentForm
      .get(parentType)
      .get('sub_district')
      .setValue(item ? item.subdistrict_name : null);

    this.parentForm.get(parentType).get('village_id').setValue(null);
    this.parentForm.get(parentType).get('urban_village').setValue(null);
  }

  onChangeVillage(item: any, parentType: string): void {
    this.parentForm
      .get(parentType)
      .get('village_id')
      .setValue(item ? +item.village_id : null);
    this.parentForm
      .get(parentType)
      .get('urban_village')
      .setValue(item ? item.village_name : null);
  }
}
