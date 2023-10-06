import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {AcademicService} from '../../../@core/api/academic.service';
import {NbToastrService} from '@nebular/theme';
import {FormArray, FormBuilder, FormControl, FormGroup, Validators} from '@angular/forms';
import swal from 'sweetalert2';
import {GeneralService} from '../../../@core/api/general.service';
import {code} from '../../../@core/data/code';

@Component({
  selector: 'skr-school-mapping-edit',
  templateUrl: './school-mapping-edit.component.html',
  styleUrls: ['./school-mapping-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchoolMappingEditComponent implements OnInit {

  @ViewChild('schoolNameStep') schoolNameStep;

  schoolId = null;
  error = null;
  schoolNames = [];

  loading = {
    init: false,
    save: false,
    delete: {},
  };

  subscriber = {
    delete: null,
  };

  schoolIDS = [];
  schoolDetail: any;
  schoolForm: FormGroup;
  schoolFormArray: FormArray;
  // schoolChildrenArray: FormArray;
  yearLevelArray: FormArray;
  provinces = null;

  constructor(
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private academicService: AcademicService,
    private toastr: NbToastrService,
    private fb: FormBuilder,
    private generalService: GeneralService,
  ) {
  }

  ngOnInit(): void {
    this.initForm();
    this.route.params.subscribe(params => {
      this.schoolId = +params.school_id;
      if (this.schoolId) {
        this.schoolIDS.push(this.schoolId);
        this.getAcademicDataDetail();
      }
    });
    this.getProvinces();
  }

  initForm() {
    this.schoolForm = new FormGroup({
      schools: this.fb.array([], Validators.required),
    });
    this.schoolFormArray = this.schoolForm.get('schools') as FormArray;
    this.schoolFormArray.push(this.initSchoolsForm());
  }

  initSchoolsForm() {
    return this.fb.group({
      school_id: new FormControl(null),
      school_location: new FormControl(null, Validators.required),
      children: this.fb.array([]),
    });
  }

  initSchoolChildrensForm() {
    return this.fb.group({
      school_location_id: new FormControl(null),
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

  // initYearLevelMappingsForm() {
  //   return this.fb.group({
  //     school_level_id: new FormControl(null),
  //     year_level_id: new FormControl(null),
  //     pathway_id: new FormControl(null),
  //     stage: new FormControl(null),
  //   });
  // }

  getAcademicDataDetail() {
    this.loading.init = true;
    this.academicService.getAcademicDataDetail({
      school_id: this.schoolId,
    }).subscribe(res => {
      if (res.status) {
        this.schoolDetail = res.data;
        this.updateDetailForm();
      } else {
        this.error = res.message;
        this.toastr.danger(res.message, code.error.error);
      }
      this.loading.init = false;
    }, err => {
      this.loading.init = false;
      this.toastr.danger(code.error.internal_server_error);
    });
  }

  updateDetailForm() {
    this.schoolFormArray = this.schoolForm.get('schools') as FormArray;
    for (let i = 0; i < this.schoolFormArray.value.length; i++) {
      this.schoolFormArray.at(i).patchValue({
        school_location: this.schoolDetail ? this.schoolDetail.school_name : null,
        school_id: this.schoolDetail ? this.schoolDetail.school_id : null,
      });
      const children = this.schoolFormArray.at(i).get('children') as FormArray;
      for (let j = 0; j < this.schoolDetail.school_location.length; j++) {
        children.push(this.fb.group({
          school_location_id: new FormControl(this.schoolDetail ? this.schoolDetail.school_location[j].school_location_id : null),
          school_initial: new FormControl(this.schoolDetail ? this.schoolDetail.school_location[j].school_initial : null, Validators.required),
          school_address: new FormControl(this.schoolDetail ? this.schoolDetail.school_location[j].school_address : null, Validators.required),
          school_short_address: new FormControl(this.schoolDetail ? this.schoolDetail.school_location[j].school_short_name : null, Validators.required),
          school_province_id: new FormControl(this.schoolDetail ? this.schoolDetail.school_location[j].province_id : null),
          school_province_name: new FormControl(this.schoolDetail ? this.schoolDetail.school_location[j].province : null),
          school_city: new FormControl(this.schoolDetail ? this.schoolDetail.school_location[j].city : null),
          school_sub_district: new FormControl(this.schoolDetail ? this.schoolDetail.school_location[j].kelurahan : null),
          school_village: new FormControl(this.schoolDetail ? this.schoolDetail.school_location[j].kecamatan : null),
          school_NPSN: new FormControl(this.schoolDetail ? this.schoolDetail.school_location[j].npsn : null),
          school_NSS: new FormControl(this.schoolDetail ? this.schoolDetail.school_location[j].nss : null),
          school_postal_code: new FormControl(this.schoolDetail ? this.schoolDetail.school_location[j].postal_code : null),
          school_phone: new FormControl(this.schoolDetail ? this.schoolDetail.school_location[j].school_phone : null),
          school_fax: new FormControl(this.schoolDetail ? this.schoolDetail.school_location[j].school_fax : null),
          school_email: new FormControl(this.schoolDetail ? this.schoolDetail.school_location[j].school_email : null),
          school_website: new FormControl(this.schoolDetail ? this.schoolDetail.school_location[j].school_web : null),
          year_levels_mapping: this.fb.array([
            this.fb.group({
              school_level_relation_id: new FormControl(null),
              school_level_id: new FormControl(null),
              year_level_id: new FormControl(null),
              pathway_id: new FormControl(null),
              stage: new FormControl(null),
            }),
          ]),
        }));

        // Eko : Untuk mendisable school_initial apabila datanya lebih dari 1
        if (this.schoolDetail.school_location.length > 1) {
          const nextSchoolNameControl = children.at(j).get('school_initial') as FormControl;
          nextSchoolNameControl.disable();
        }

        const mapping = this.schoolDetail.school_location[j].mapping;
        if (mapping.length > 0) {
          const mappingForm = children.at(j).get('year_levels_mapping') as FormArray;
          mappingForm.clear();
          for (let mappingIndex = 0; mappingIndex < mapping.length; mappingIndex++) {
            const mappingData = this.fb.group({
              school_level_relation_id: mapping[mappingIndex].school_level_relation_id,
              school_level_id: mapping[mappingIndex].school_level_id,
              year_level_id: mapping[mappingIndex].year_level_id,
              pathway_id: mapping[mappingIndex].pathway_id,
              stage: mapping[mappingIndex].order_number,
            });
            mappingForm.push(mappingData);
          }
        }

        this.ref.detectChanges();
      }
    }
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
              school_level_relation_id: new FormControl(null),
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
    if (this.subscriber.delete) {
      this.subscriber.delete.unsubscribe();
    }

    this.loading.delete[schoolIndex] = true;
    this.subscriber.delete =
      this
        .academicService
        .deleteAcademicDataBySchoolId(this.schoolFormArray.value[schoolIndex].school_id)
        .subscribe(res => {
          if (res.status) {
            this.schoolFormArray.removeAt(schoolIndex);
            this.router.navigate(['../../'], {relativeTo: this.route});
          } else {
            // Eko : Section ini perlu didetailkan pesan error dari backend
            // apabila hanya ingin hapus dari form sekolah yg blm ada di database,
            // cukup hapus formnya aja tanpa toast error karena sekolah tidak ditemukan di database
            this.schoolFormArray.removeAt(schoolIndex);
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.delete[schoolIndex] = false;
          this.ref.detectChanges();
        }, err => {
          this.loading.delete[schoolIndex] = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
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
    // const children = this.schoolFormArray.at(schoolIndex).get('children') as FormArray;
    // children.push(schoolData);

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

  validateSchoolInitial(): void {
    this.schoolNameStep.next();
    this.onInitYearLevelMapping();
  }

  // onInitYearLevelMapping() {
  //   const schools = this.schoolForm.get('schools') as FormArray;
  //   for (let i = 0; i < schools.value.length; i++) {
  //     const childrenLength = schools.at(i).get('children').value.length;
  //     for (let childIndex = 0; childIndex < childrenLength; childIndex++) {
  //       const mappingLength = (schools.at(i).get('children') as FormArray).at(childIndex).get('year_levels_mapping').value.length;
  //       const mappings =  (schools.at(i).get('children') as FormArray).at(childIndex).get('year_levels_mapping') as FormArray;
  //       for (let mappingIndex = 0; mappingIndex < mappingLength; mappingIndex++) {
  //         mappings.at(mappingIndex).get('school_level_id').setValidators([Validators.required]);
  //         mappings.at(mappingIndex).get('year_level_id').setValidators([Validators.required]);
  //         mappings.at(mappingIndex).get('pathway_id').setValidators([Validators.required]);
  //         mappings.at(mappingIndex).get('stage').setValidators([Validators.required]);
  //         mappings.at(mappingIndex).get('school_level_id').updateValueAndValidity();
  //         mappings.at(mappingIndex).get('year_level_id').updateValueAndValidity();
  //         mappings.at(mappingIndex).get('pathway_id').updateValueAndValidity();
  //         mappings.at(mappingIndex).get('stage').updateValueAndValidity();
  //       }
  //     }
  //   }
  // }

  // onClearYearLevelMapping() {
  //   const schools = this.schoolForm.get('schools') as FormArray;
  //   for (let i = 0; i < schools.length; i++) {
  //     const childrenLength = schools.at(i).get('children').value.length;
  //     for (let j = 0; j < childrenLength; j++) {
  //       const mappingLength = (schools.at(i).get('children') as FormArray).at(j).get('year_levels_mapping').value.length;
  //       const mappings =  (schools.at(i).get('children') as FormArray).at(j).get('year_levels_mapping') as FormArray;
  //       for (let k = 0; k < mappingLength; k++) {
  //         mappings.at(k).get('school_level_id').clearValidators();
  //         mappings.at(k).get('year_level_id').clearValidators();
  //         mappings.at(k).get('pathway_id').clearValidators();
  //         mappings.at(k).get('stage').clearValidators();
  //         mappings.at(k).get('school_level_id').updateValueAndValidity();
  //         mappings.at(k).get('year_level_id').updateValueAndValidity();
  //         mappings.at(k).get('pathway_id').updateValueAndValidity();
  //         mappings.at(k).get('stage').updateValueAndValidity();
  //       }
  //     }
  //   }
  // }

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

  onChangeYearLevel(item, schoolIndex, childIndex, mappingIndex) {
    const mappings =  (this.schoolFormArray.at(schoolIndex).get('children') as FormArray)
      .at(childIndex).get('year_levels_mapping') as FormArray;
    mappings.at(mappingIndex).patchValue({
      year_level_id: item ? item.year_level_id : null,
    });
  }

  onChangeSchoolLevel(item, schoolIndex, childIndex, mappingIndex) {
    const mappings = (this.schoolFormArray.at(schoolIndex).get('children') as FormArray)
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

  onChangeProvince(item, schoolIndex, childIndex) {
    this.schoolForm.get('schools').get(`${schoolIndex}`).get('children').get(`${childIndex}`).get('school_province_id')
      .setValue(item ? item.province_id : null);
    this.schoolForm.get('schools').get(`${schoolIndex}`).get('children').get(`${childIndex}`).get('school_province_name')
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
    this.loading.save = true;
    this.academicService.updateAcademicData(this.schoolForm.value)
    .subscribe((res) => {
      if (res.status) {
        this.loading.save = false;
        this.toastr.success('Academic Data Updated', 'Saved');
        this.router.navigate(['/pages/school-mapping'], {relativeTo: this.route});
      } else {
        this.loading.save = false;
        this.error = res.message;
      }
      this.ref.detectChanges();
    }, err => {
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.ref.detectChanges();
    });
  }

}
