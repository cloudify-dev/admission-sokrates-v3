import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {NbToastrService} from '@nebular/theme';
import {AcademicService} from '../../../@core/api/academic.service';
import {ActivatedRoute, Router} from '@angular/router';
import {FormArray, FormBuilder, FormControl, FormGroup, Validators} from '@angular/forms';
import {GeneralService} from '../../../@core/api/general.service';
import {code} from '../../../@core/data/code';
import swal from 'sweetalert2';

@Component({
  selector: 'skr-school-mapping-add',
  templateUrl: './school-mapping-add.component.html',
  styleUrls: ['./school-mapping-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchoolMappingAddComponent implements OnInit {

  @ViewChild('schoolNameStep') schoolNameStep;

  loading = false;

  error = null;
  schoolForm: FormGroup;
  schoolFormArray: FormArray;
  schoolChildrenArray: FormArray;
  yearLevelArray: FormArray;
  provinces = null;

  required: '&nbsp;<span select-class="text-danger">*</span>';

  constructor(
    private academicService: AcademicService,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private router: Router,
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private generalService: GeneralService,
  ) {
  }

  ngOnInit(): void {
    this.initForm();
    this.getProvinces();
  }

  initForm() {
    this.schoolForm = new FormGroup({
      schools: this.fb.array([], Validators.required),
    });
    this.schoolFormArray = this.schoolForm.get('schools') as FormArray;
    this.schoolFormArray.push(this.initSchoolsForm());

    for (let iSchools = 0; iSchools < this.schoolFormArray.length; iSchools++) {
      this.schoolChildrenArray = this.schoolFormArray.at(iSchools).get('children') as FormArray;
      this.schoolChildrenArray.push(this.initSchoolChildrensForm());

      for (let iYear = 0; iYear < this.schoolChildrenArray.length; iYear++) {
        this.yearLevelArray = this.schoolChildrenArray.at(iYear).get('year_levels_mapping') as FormArray;
        this.yearLevelArray.push(this.initYearLevelMappingsForm());
      }
    }
  }

  initSchoolsForm() {
    return this.fb.group({
      school_location: new FormControl(null, Validators.required),
      children: this.fb.array([]),
    });
  }

  initSchoolChildrensForm() {
    return this.fb.group({
      school_initial: new FormControl(null, Validators.required),
      school_address: new FormControl(null, Validators.required),
      school_short_address: new FormControl(null, Validators.required),
      school_province_id: new FormControl(null),
      school_province_name: new FormControl(null),
      school_city: new FormControl(null),
      school_sub_district: new FormControl(null),
      school_village: new FormControl(null),
      school_NPSN: new FormControl(null),
      school_NSS: new FormControl(null),
      school_postal_code: new FormControl(null),
      school_phone: new FormControl(null),
      school_fax: new FormControl(null),
      school_email: new FormControl(null),
      school_website: new FormControl(null),
      year_levels_mapping: this.fb.array([]),
    });
  }

  initYearLevelMappingsForm() {
    return this.fb.group({
      school_level_id: new FormControl(null),
      year_level_id: new FormControl(null),
      pathway_id: new FormControl(null),
      stage: new FormControl(null),
    });
  }

  onAddSchool() {
    const schoolData = this.fb.group({
      school_location: new FormControl(null, Validators.required),
      children: this.fb.array([
        this.fb.group({
          school_initial: new FormControl(null, Validators.required),
          school_address: new FormControl(null, Validators.required),
          school_short_address: new FormControl(null, Validators.required),
          school_province_id: new FormControl(null),
          school_province_name: new FormControl(null),
          school_city: new FormControl(null),
          school_sub_district: new FormControl(null),
          school_village: new FormControl(null),
          school_NPSN: new FormControl(null),
          school_NSS: new FormControl(null),
          school_postal_code: new FormControl(null),
          school_phone: new FormControl(null),
          school_fax: new FormControl(null),
          school_email: new FormControl(null),
          school_website: new FormControl(null),
          year_levels_mapping: this.fb.array([
            this.fb.group({
              school_level_id: new FormControl(null),
              year_level_id: new FormControl(null),
              pathway_id: new FormControl(null),
              stage: new FormControl(null),
            }),
          ]),
        }),
      ]),
    });

    this.schoolFormArray.push(schoolData);
  }

  onDeleteSchoolNames(schoolIndex) {
    this.schoolFormArray.removeAt(schoolIndex);
  }

  onAddSchoolDetail(schoolIndex) {
    const schoolData = this.fb.group({
      school_initial: new FormControl(null, Validators.required),
      school_address: new FormControl(null, Validators.required),
      school_short_address: new FormControl(null, Validators.required),
      school_province_id: new FormControl(null),
      school_province_name: new FormControl(null),
      school_city: new FormControl(null),
      school_sub_district: new FormControl(null),
      school_village: new FormControl(null),
      school_NPSN: new FormControl(null),
      school_NSS: new FormControl(null),
      school_postal_code: new FormControl(null),
      school_phone: new FormControl(null),
      school_fax: new FormControl(null),
      school_email: new FormControl(null),
      school_website: new FormControl(null),
      year_levels_mapping: this.fb.array([
        this.fb.group({
          school_level_id: new FormControl(null),
          year_level_id: new FormControl(null),
          pathway_id: new FormControl(null),
          stage: new FormControl(null),
        }),
      ]),
    });

    // Eko : Deteksi parent element dari form
    const children = this.schoolFormArray.at(schoolIndex).get('children') as FormArray;
    // Eko : Deteksi value element school_initial dari field sebelumnya
    // Eko : Apabila ada perubahan struktur form, children.at(0) harus disesuaikan indexnya
    const previousSchoolName = children.at(0).get('school_initial').value;

    // Eko : Tambahkan value dari school_initial field sebelumnya ke field selanjutnya
    schoolData.patchValue({
      'school_initial': previousSchoolName,
    });

    // Eko : nonaktifkan dan atur readonly pada field selanjutnya dan sebelumnya
    let index = 0;

    if (children.length > 1) {
        index = children.length - 1;
    }

    // Eko : disable field sebelumnya
    const previousSchoolNameControl = children.at(index).get('school_initial') as FormControl;
    previousSchoolNameControl.disable();

    // Eko : tambahkan elemen selanjutnya
    children.push(schoolData);

    // Eko : disable field selanjutnya
    const nextSchoolNameControl = children.at(index + 1).get('school_initial') as FormControl;
    nextSchoolNameControl.disable();
  }

  validateSchoolInitial(): void {
    this.schoolNameStep.next();
    this.onInitYearLevelMapping();
  }

  onPopSchoolDetail(schoolIndex) {
    const children = this.schoolFormArray.at(schoolIndex).get('children') as FormArray;
    const childrenLength = this.schoolFormArray.at(schoolIndex).get('children').value.length;
    children.removeAt((childrenLength - 1));

    if (childrenLength <= 2) {
      const nextSchoolNameControl = children.at(0).get('school_initial') as FormControl;
      nextSchoolNameControl.enable();
    }
  }

  onInitYearLevelMapping() {
    const school = this.schoolFormArray.value.length;
    for (let schoolIndex = 0; schoolIndex < school; schoolIndex++) {
      // Eko : Untuk mendeteksi semua field school_initial yang disabled
      const children = this.schoolFormArray.at(schoolIndex).get('children');
      const childrenArray = children as FormArray;
      const childrenLength = children.value.length;

      for (let childIndex = 0; childIndex < childrenLength; childIndex++) {
        // Eko : Field yang disabled, harus di enable agar dapat di retrieve valuenya
        const previousSchoolNameControl = childrenArray.at(childIndex).get('school_initial') as FormControl;
        previousSchoolNameControl.enable();

        const mappingLength = (this.schoolFormArray.at(schoolIndex).get('children') as FormArray)
        .at(childIndex).get('year_levels_mapping').value.length;
        const mappings =  (this.schoolFormArray.at(schoolIndex).get('children') as FormArray)
        .at(childIndex).get('year_levels_mapping') as FormArray;
        for (let mappingIndex = 0; mappingIndex < mappingLength; mappingIndex++) {
          mappings.at(mappingIndex).get('school_level_id').setValidators([Validators.required]);
          mappings.at(mappingIndex).get('year_level_id').setValidators([Validators.required]);
          mappings.at(mappingIndex).get('pathway_id').setValidators([Validators.required]);
          mappings.at(mappingIndex).get('stage').setValidators([Validators.required]);
          mappings.at(mappingIndex).get('school_level_id').updateValueAndValidity();
          mappings.at(mappingIndex).get('year_level_id').updateValueAndValidity();
          mappings.at(mappingIndex).get('pathway_id').updateValueAndValidity();
          mappings.at(mappingIndex).get('stage').updateValueAndValidity();
        }
      }
    }
  }

  onClearYearLevelMapping() {
    const school = this.schoolFormArray.value.length;
    for (let schoolIndex = 0; schoolIndex < school; schoolIndex++) {
      // Eko : Untuk mendeteksi semua field school_initial yang enabled
      const children = this.schoolFormArray.at(schoolIndex).get('children');
      const childrenArray = children as FormArray;
      const childrenLength = children.value.length;

      for (let childIndex = 0; childIndex < childrenLength; childIndex++) {
        // Eko : Field yang enabled lebih dari 1, harus di disable kembali agar dapat dikontrol inputannya oleh user agar sama terus
        if (childrenLength > 1) {
          const previousSchoolNameControl = childrenArray.at(childIndex).get('school_initial') as FormControl;
          previousSchoolNameControl.disable();
        }

        const mappingLength = (this.schoolFormArray.at(schoolIndex).get('children') as FormArray)
        .at(childIndex).get('year_levels_mapping').value.length;
        const mappings =  (this.schoolFormArray.at(schoolIndex).get('children') as FormArray)
        .at(childIndex).get('year_levels_mapping') as FormArray;
        for (let mappingIndex = 0; mappingIndex < mappingLength; mappingIndex++) {
          mappings.at(mappingIndex).get('school_level_id').clearValidators();
          mappings.at(mappingIndex).get('year_level_id').clearValidators();
          mappings.at(mappingIndex).get('pathway_id').clearValidators();
          mappings.at(mappingIndex).get('stage').clearValidators();
          mappings.at(mappingIndex).get('school_level_id').updateValueAndValidity();
          mappings.at(mappingIndex).get('year_level_id').updateValueAndValidity();
          mappings.at(mappingIndex).get('pathway_id').updateValueAndValidity();
          mappings.at(mappingIndex).get('stage').updateValueAndValidity();
        }
      }
    }
  }

  onPopYearLevelMapping(schoolIndex, childIndex) {
    const mappings = (this.schoolFormArray.at(schoolIndex).get('children') as FormArray)
    .at(childIndex).get('year_levels_mapping') as FormArray;
    const mappingsLength = (this.schoolFormArray.at(schoolIndex).get('children') as FormArray)
    .at(childIndex).get('year_levels_mapping').value.length;
    mappings.removeAt((mappingsLength - 1));
  }

  onAddYearLevelMapping(schoolIndex, childIndex) {
    const mappingsData = this.fb.group({
      school_level_id: new FormControl(null, Validators.required),
      year_level_id: new FormControl(null, Validators.required),
      pathway_id: new FormControl(null, Validators.required),
      stage: new FormControl(null, Validators.required),
    });
    const mappings = (this.schoolFormArray.at(schoolIndex).get('children') as FormArray)
    .at(childIndex).get('year_levels_mapping') as FormArray;
    mappings.push(mappingsData);
  }

  onChangeYearLevel(item, schoolIndex, childIndex, mappingIndex) {
    const mappings =  (this.schoolFormArray.at(schoolIndex).get('children') as FormArray)
    .at(childIndex).get('year_levels_mapping') as FormArray;
    mappings.at(mappingIndex).patchValue({
      year_level_id: item ? item.year_level_id : null,
    });
  }

  onChangeSchoolLevel(item, schoolIndex, childIndex, mappingIndex) {
    const mappings =  (this.schoolFormArray.at(schoolIndex).get('children') as FormArray)
    .at(childIndex).get('year_levels_mapping') as FormArray;
    if (item) {
      mappings.at(mappingIndex).patchValue({
        school_level_id: item ? item.school_level_id : null,
      });
    }
  }

  onChangePathway(item, schoolIndex, childIndex, mappingIndex) {
    const mappings =  (this.schoolFormArray.at(schoolIndex).get('children') as FormArray)
    .at(childIndex).get('year_levels_mapping') as FormArray;
    mappings.at(mappingIndex).patchValue({
      pathway_id: item ? item.pathway_id : null,
    });
  }

  getProvinces() {
    this.generalService.getProvinces()
      .subscribe(response => {
        if (response.status) {
          this.provinces = response.data;
        } else {
          this.error = response.message;
          this.toastr.danger(this.error);
        }
        this.ref.detectChanges();
      }, error => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error);
        this.ref.detectChanges();
      });
  }

  onChangeProvince(item, index) {
    this.schoolForm.get('schools').get('0').get('children').get(`${index}`).get('school_province_id')
      .setValue(item ? item.province_id : null);
    this.schoolForm.get('schools').get('0').get('children').get(`${index}`).get('school_province_name')
      .setValue(item ? item.province_name : null);
  }

  validateStage(): void {
    const schools = this.schoolForm.value.schools;
    for (const school of schools) {
      const children = school.children;
      for (const child of children) {
        const yearLevelMappings = child.year_levels_mapping;
        for (const yearLevelMapping of yearLevelMappings) {
          const mappings = yearLevelMappings
            .filter( (item) =>
              +item.school_level_id === +yearLevelMapping.school_level_id
              && +item.year_level_id === +yearLevelMapping.year_level_id);
          if (mappings.length > 1) {
            const uniqueStage = [...new Set(...[mappings.map(i => i.stage)])];
            if (uniqueStage.length > 1) {
              swal.fire({
                text: 'Stage with same school level and year level, must be same!',
                icon: 'warning',
                confirmButtonColor: '#3085d6',
                confirmButtonText: 'OK',
              });
              return;
            }
          }

        }
      }
    }
    this.onSave();
  }

  onSave() {
    this.error = null;
    this.loading = true;
    this.ref.detectChanges();
    this.academicService.saveAcademicData(this.schoolForm.value)
    .subscribe((res) => {
      if (res.status) {
        this.toastr.success('Data Saved', 'Academic Data');

        this.loading = false;
        this.ref.detectChanges();

        this.router.navigate(['../'], {relativeTo: this.route});
      } else {
        this.error = res.message;
        this.loading = false;
        this.ref.detectChanges();
      }
    }, error => {
      this.loading = false;
      this.ref.detectChanges();
    });

  }

}
