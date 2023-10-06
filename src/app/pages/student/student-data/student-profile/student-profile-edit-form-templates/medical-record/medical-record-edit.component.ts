import {ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {FormControl, FormGroup, NgForm} from '@angular/forms';
import {StudentDataService} from '../../../../../../@core/api/student-data.service';
import {code} from '../../../../../../@core/data/code';
import {NbToastrService} from '@nebular/theme';
import {TranslateService} from '@ngx-translate/core';
import {ConfigService} from '../../../../../../@core/utils/config.service';

@Component({
  selector: 'skr-medical-record-edit',
  templateUrl: './medical-record-edit.component.html',
  styleUrls: ['./medical-record-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MedicalRecordEditComponent implements OnInit {

  localStorageName = 'client.select_blood_types';

  @Input()
  usingLocalStorage = true;

  @Input()
  medicalRecordForm: FormGroup;

  id: number;
  hasData: boolean;
  isSaving: boolean;
  selectedBloodItem = null;

  loading = {
    init: false,
    save: false,
  };

  error = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private toastr: NbToastrService,
    private studentDataService: StudentDataService,
    private ref: ChangeDetectorRef,
    private translateService: TranslateService,
    private config: ConfigService,
  ) {
  }

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.params.id);
    this.initForm();
    this.getStudentDetails();
  }

  getStudentDetails() {
    this.loading.init = true;
    this.hasData = false;
    this.studentDataService.studentMedicalRecordDetail(this.id)
      .subscribe(response => {
        if (response.status) {
          const dataMedicalRecord = response.data;
          if (dataMedicalRecord) {
            this.medicalRecordForm.patchValue({
              student_id: dataMedicalRecord.student_id,
              student_blood_type: dataMedicalRecord.student_blood_type,
              student_has_limited_physical_activity: dataMedicalRecord.student_has_limited_physical_activity,
              desc_has_limited_physical_activity: dataMedicalRecord.desc_has_limited_physical_activity,
              student_has_special_equipment_needs: dataMedicalRecord.student_has_special_equipment_needs,
              desc_has_special_equipment_needs: dataMedicalRecord.desc_has_special_equipment_needs,
              student_has_sensitive: dataMedicalRecord.student_has_sensitive,
              desc_has_sensitive: dataMedicalRecord.desc_has_sensitive,
              student_has_regular_consumption: dataMedicalRecord.student_has_regular_consumption,
              desc_has_regular_consumption: dataMedicalRecord.desc_has_regular_consumption,
              student_has_related_surgeries: dataMedicalRecord.student_has_related_surgeries,
              desc_has_related_surgeries: dataMedicalRecord.desc_has_related_surgeries,
              student_has_other_concern: dataMedicalRecord.student_has_other_concern,
              desc_has_other_concern: dataMedicalRecord.desc_has_other_concern,
              student_medical_record_id: dataMedicalRecord.student_medical_record_id,
            });

            this.onSaveBloodTypeLocalStorage(dataMedicalRecord.student_blood_type);
          }
        } else {
          this.error = response.message;
          this.toastr.danger(response.message);
        }
        this.loading.init = false;
        this.ref.detectChanges();
      }, error => {
        this.loading.init = false;
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
      });
  }

  onSaveBloodTypeLocalStorage(value) {
    this.config.setConfig(this.localStorageName, JSON.stringify({
      blood_type_name: value,
    }));
  }

  initForm() {
    this.medicalRecordForm = new FormGroup({
      'student_id': new FormControl(null),
      'student_blood_type': new FormControl(null),
      'student_has_limited_physical_activity': new FormControl(false),
      'desc_has_limited_physical_activity': new FormControl(null),
      'student_has_special_equipment_needs': new FormControl(false),
      'desc_has_special_equipment_needs': new FormControl(null),
      'student_has_sensitive': new FormControl(false),
      'desc_has_sensitive': new FormControl(null),
      'student_has_regular_consumption': new FormControl(false),
      'desc_has_regular_consumption': new FormControl(null),
      'student_has_related_surgeries': new FormControl(false),
      'desc_has_related_surgeries': new FormControl(null),
      'student_has_other_concern': new FormControl(false),
      'desc_has_other_concern': new FormControl(null),
      'student_medical_record_id': new FormControl(null),
    });
  }

  onChangeLimitedPhysicalActivity(item) {
    this.medicalRecordForm.controls['student_has_limited_physical_activity'].markAsTouched();
    this.medicalRecordForm.controls['student_has_limited_physical_activity'].setValue(item === true ? 'Y' : 'N');
  }

  onChangeHaveSpecialEquipment(item) {
    this.medicalRecordForm.controls['student_has_special_equipment_needs'].markAsTouched();
    this.medicalRecordForm.controls['student_has_special_equipment_needs'].setValue(item === true ? 'Y' : 'N');
  }

  onChangeStudentHaveAllergies(item) {
    this.medicalRecordForm.controls['student_has_sensitive'].markAsTouched();
    this.medicalRecordForm.controls['student_has_sensitive'].setValue(item === true ? 'Y' : 'N');
  }

  onChangeStudentHaveMedicine(item) {
    this.medicalRecordForm.controls['student_has_regular_consumption'].markAsTouched();
    this.medicalRecordForm.controls['student_has_regular_consumption'].setValue(item === true ? 'Y' : 'N');
  }

  onChangeStudentHaveChronicMedical(item) {
    this.medicalRecordForm.controls['student_has_related_surgeries'].markAsTouched();
    this.medicalRecordForm.controls['student_has_related_surgeries'].setValue(item === true ? 'Y' : 'N');
  }

  onChangeStudentHaveOtherMedicalConcern(item) {
    this.medicalRecordForm.controls['student_has_other_concern'].markAsTouched();
    this.medicalRecordForm.controls['student_has_other_concern'].setValue(item === true ? 'Y' : 'N');
  }

  onClickBack() {
    if (this.router.url === '/pages/student/student-data/' + this.id + '/medical-record-edit') {
      this.router.navigate(['pages/student/student-data', this.id, 'profile']);
    } else {
      this.router.navigate(['pages/student/my-profile']);
    }
  }

  onSubmit(form) {
    this.loading.save = true;
    this.studentDataService.studentMedicalRecordUpdate(
      this.id,
      form.value,
    )
      .subscribe(response => {
        if (response.status) {
          this.loading.save = false;
          this.translateService.get('student_data.menu')
            .subscribe(text => {
              this.toastr.success(text.edit_medical_record, code.success.success, {
                destroyByClick: true,
                duration: 2000,
                icon: 'checkmark-circle-outline',
              });
              this.onClickBack();
            });
        } else {
          this.loading.save = false;
          this.error = response.message;
          this.toastr.danger(response.message);
        }
        this.loading.save = false;
        this.ref.detectChanges();
      }, error => {
        this.loading.save = false;
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
      });
  }

  onBloodTypesChanged(event) {
    // Eko 6 Jun 23, bugs fix blood type tidak terupdate
    this.medicalRecordForm.patchValue({
      student_blood_type: event.blood_type_name,
    });
  }
}
