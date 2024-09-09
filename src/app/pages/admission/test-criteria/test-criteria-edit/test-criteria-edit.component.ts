import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbToastrService } from '@nebular/theme';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { code } from '../../../../@core/data/code';
import swal from 'sweetalert2';
import { swalProviderToken } from '@sweetalert2/ngx-sweetalert2/lib/di';

@Component({
  selector: 'skr-test-criteria-edit',
  templateUrl: './test-criteria-edit.component.html',
  styleUrls: ['./test-criteria-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestCriteriaEditComponent implements OnInit {

  loading = {
    save: false,
    init: false,
    criteria_check_schedule: false,
  };

  subscriber = {
    save: null,
    init: null,
    criteria_check_schedule: null,
  };

  criteria = {
    delete: [],
    update: [],
    create: [],
  };

  assessment = {
    create: [],
    update: [],
    delete: [],
  };

  error = null;
  form: FormGroup;
  isSafeToDelete = false;

  criteriaBody = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private admissionService: AdmissionService,
    private ref: ChangeDetectorRef,
  ) {
  }

  ngOnInit(): void {
    this.initform();
    this.route.params
      .subscribe(params => {
        this.criteriaBody = {
          academic_year: params.academic_year,
          school_level_id: +params.school_level_id,
          school_location_id: +params.school_location_id,
        };
        this.getTestCriteria(this.criteriaBody);
      });
  }

  initform(): void {
    this.form = new FormGroup({
      academic_year: new FormControl(null),
      school_location_id: new FormControl(null),
      school_location_name: new FormControl(null),
      school_location_address: new FormControl(null),
      school_level_id: new FormControl(null),
      school_level_name: new FormControl(null),
      criteria: new FormArray([]),
    });
  }

  getTestCriteria(body): void {
    if (this.subscriber.init) {
      this.subscriber.init.unsubscribe();
    }

    this.loading.init = true;
    this.subscriber.init =
      this
        .admissionService
        .criteriaDetail(body)
        .subscribe(res => {
          if (res.status) {
            this.patchValue(res.data);
          } else {
            this.error = res.message;
            this.toastr.danger(this.error, code.error.error);
          }
          this.loading.init = false;
          this.ref.detectChanges();
        }, err => {
          this.error = code.error.internal_server_error;
          this.toastr.danger(this.error, code.error.error);
          this.loading.init = false;
          this.ref.detectChanges();
        });
  }

  patchValue(data: any): void {
    this.form.patchValue({
      academic_year: data.academic_year,
      school_location_id: data.school_location_id,
      school_location_name: data.school_location_name,
      school_location_address: data.school_location_address,
      school_level_id: data.school_level_id,
      school_level_name: data.school_level_name,
    });

    for (let i = 0; i < data.criterias.length; i++) {
      this.criteria.update.push(data.criterias[i]);
      this.onGetCriteria().push(this.onNewCriteria(data.criterias[i]));
    }

    for (const assessment of data.assessments) {
      const index = this.onGetCriteria().value.findIndex(i => i.criteria_id === assessment.criteria_id);

      if (index !== -1) {
        this.onGetAssessments(index).push(this.onNewAssessments(assessment));
        this.assessment.update.push(assessment);
      }
    }
  }

  onGetCriteria(): FormArray {
    return (this.form.controls['criteria']) as FormArray;
  }

  onGetAssessments(index: number) {
    return (this.onGetCriteria().at(index).get('assessments')) as FormArray;
  }

  onNewCriteria(criteria: any = null): FormGroup {
    return new FormGroup({
      'criteria_id': new FormControl(criteria ? criteria.criteria_id : null),
      'criteria_name': new FormControl(criteria ? criteria.criteria_name : null, Validators.required),
      'criteria_min_score': new FormControl(criteria ? criteria.criteria_min_score : null, Validators.required),
      'assessments': new FormArray([]),
    });
  }

  onNewAssessments(assessment: any = null): FormGroup {
    return new FormGroup({
      'criteria_id': new FormControl(assessment ? assessment.criteria_id : null),
      'assessment_id': new FormControl(assessment ? assessment.assessment_id : null),
      'assessment_name': new FormControl(assessment ? assessment.assessment_name : null, Validators.required),
    });
  }

  onPopCriteria(criteriaIndex = null) {
    if (this.isSafeToDelete) {
      const criteria = this.onGetCriteria().at(criteriaIndex !== null ? criteriaIndex : this.onGetCriteria().length - 1).value;
      const index = this.criteria.update.findIndex(i => +i.criteria_id === +criteria.criteria_id);

      if (index !== -1) {
        this.criteria.update.splice(index, 1);
      }

      this.criteria.delete.push(criteria);
      this.onGetCriteria().removeAt(criteriaIndex !== null ? criteriaIndex : this.onGetCriteria().length - 1);
    }

    this.ref.detectChanges();
  }

  onPushCriteria(criteria: any = null): void {
    this.onGetCriteria().push(this.onNewCriteria(criteria));
    this.onPushAssessments(this.onGetCriteria().length - 1);
  }

  onPopAssessments(index: number) {
    if (this.isSafeToDelete) {
      const assessment = this.onGetAssessments(index).at(this.onGetAssessments(index).length - 1).value;

      const assessmentIndex = this.assessment.update.findIndex(i => +i.assessment_id === +assessment.assessment_id);

      if (assessmentIndex !== -1) {
        this.assessment.delete.push(assessment);
        this.assessment.update.splice(assessmentIndex, 1);
        this.onGetAssessments(index).removeAt(this.onGetAssessments(index).length - 1);
      } else {
        this.onGetAssessments(index).removeAt(this.onGetAssessments(index).length - 1);
      }
    }
  }

  onPushAssessments(index = null, assessment: any = null): void {
    const criteriaId = this.onGetCriteria().at(index).value.criteria_id;
    this.onGetAssessments(index).push(this.onNewAssessments({
      criteria_id: criteriaId,
      ...assessment,
    }));
  }

  async criteriaCheckSchedule(tag: string, index = null) {
    if (this.subscriber.criteria_check_schedule) {
      this.subscriber.criteria_check_schedule.unsubscribe();
    }

    let dataToBeDeleted = null;
    if (tag === 'assessment') {
      dataToBeDeleted = this.onGetAssessments(index).at(this.onGetAssessments(index).length - 1).value;
    } else if (tag === 'criteria') {
      dataToBeDeleted = this.onGetCriteria().at(index !== null ? index : this.onGetCriteria().length - 1).value;
    } else {
      this.toastr.danger('No tags matches!', code.error.error);
      return;
    }

    this.loading.criteria_check_schedule = true;
    return new Promise<void>((resolve, reject) => {
      this.subscriber.criteria_check_schedule = this.admissionService.criteriaCheck({
        tag,
        data: dataToBeDeleted,
      }).subscribe(
        async (res) => {
          let swalTitle = null;
          let swalText = null;

          if (res.status) {
            this.isSafeToDelete = res.data.length === 0;  // Set isSafeToDelete based on response data

            if (!this.isSafeToDelete) {
              if (tag === 'assessment') {
                swalTitle = 'Assessment is Scheduled!';
                swalText = `Assessment ${res.data[0].assessment_name} is already scheduled!`;
              } else if (tag === 'criteria') {
                swalTitle = 'Criteria is Scheduled!';
                swalText = `Criteria ${res.data[0].criteria_name} is already scheduled!`;
              } else {
                this.toastr.danger('No tags matches!', code.error.error);
                reject('No tags matches!');
              }
            }
          } else {
            this.isSafeToDelete = false;
            this.error = res.message;
            // this.toastr.danger(this.error, code.error.error);
            swalTitle = code.error.error;
            swalText = this.error;
          }

          if (!this.isSafeToDelete) {
            swal.fire({
              title: swalTitle,
              text: swalText,
              icon: 'error',
              confirmButtonColor: '#3085d6',
              confirmButtonText: 'OK',
            });
          } else if (tag === 'assessment') {
            this.onPopAssessments(index);
          } else if (tag === 'criteria') {
            this.onPopCriteria(index);
          } else {
            this.toastr.danger('No tags matches!', code.error.error);
            reject('No tags matches!');
          }

          this.loading.criteria_check_schedule = false;
          this.ref.detectChanges();
          resolve();  // Resolve the promise after subscription completes
        },
        (err) => {
          this.isSafeToDelete = false;
          this.error = code.error.internal_server_error;
          swal.fire({
            title: code.error.error,
            text: this.error,
            icon: 'error',
            confirmButtonColor: '#3085d6',
            confirmButtonText: 'OK',
          });

          this.loading.criteria_check_schedule = false;
          this.ref.detectChanges();
          reject(err);  // Reject the promise if an error occurs
        },
      );
    });
  }

  onCancel(): void {
    this.router.navigate([`../../../../`], { relativeTo: this.route });
  }

  onSubmit(): void {
    this.criteria.create = [];
    this.assessment.create = [];

    const criteria = this.form.value.criteria;
    criteria.forEach(i => {
      if (i.criteria_id === null) {
        this.criteria.create.push(i);
      }

      const criteriaIndex = this.criteria.update.findIndex(item => +item.criteria_id === +i.criteria_id);

      if (criteriaIndex !== -1) {
        this.criteria.update[criteriaIndex].criteria_name = i.criteria_name;
        this.criteria.update[criteriaIndex].criteria_min_score = i.criteria_min_score;
      }

      i.assessments.forEach(j => {
        if (j.assessment_id === null) {
          this.assessment.create.push(j);
        }

        const assessmentIndex = this.assessment.update.findIndex(item => +item.assessment_id === +j.assessment_id);

        if (assessmentIndex !== -1) {
          this.assessment.update[assessmentIndex].assessment_name = j.assessment_name;
        }
      });
    });

    if (this.form.invalid) {
      return;
    }

    if (this.subscriber.save) {
      this.subscriber.save.unsubscribe();
    }

    this.loading.save = true;
    this.subscriber.save =
      this
        .admissionService
        .criteriaUpdate({
          academic_year: this.form.value.academic_year,
          school_level_id: this.form.value.school_level_id,
          school_location_id: this.form.value.school_location_id,
          criteria: this.criteria,
          assessment: this.assessment,
        }).subscribe(res => {
          let swalTitle = null;
          let swalText = null;

          if (res.status) {
            this.toastr.success(code.success.data_updated, code.success.success);
            this.onCancel();
          } else {
            if (res.message.includes(' || ')) {
              const splitResMessage = res.message.split(' || ');
              swalTitle = splitResMessage[0];
              swalText = splitResMessage[1];

              swal.fire({
                title: swalTitle,
                text: swalText,
                icon: 'error',
                confirmButtonColor: '#3085d6',
                confirmButtonText: 'OK',
              });
            } else {
              this.toastr.danger(res.message, code.error.error);
            }
          }
          this.loading.save = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.save = false;
          this.ref.detectChanges();
        });
  }
}
