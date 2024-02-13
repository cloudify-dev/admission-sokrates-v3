import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {AdmissionService} from '../../../../@core/api/admission.service';
import {code} from '../../../../@core/data/code';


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
  };

  subscriber = {
    save: null,
    init: null,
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
      this.assessment.update.push(assessment);
      const index = this.onGetCriteria().value.findIndex(i => i.criteria_id === assessment.criteria_id);
      if (index !== -1) {
        this.onGetAssessments(index).push(this.onNewAssessments(assessment));
      }
    }
  }

  onGetCriteria(): FormArray {
    return (this.form.controls['criteria']) as FormArray;
  }

  onGetAssessments(index) {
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

  onPopCriteria(criteriaIndex = null): void {
    const criteria = this.onGetCriteria().at(criteriaIndex !== null ? criteriaIndex : this.onGetCriteria().length - 1).value;
    const index = this.criteria.update.findIndex(i => +i.criteria_id === +criteria.criteria_id);
    if (index !== -1) {
      this.criteria.update.splice(index, 1);
    }
    this.criteria.delete.push(criteria);
    this.onGetCriteria().removeAt(criteriaIndex !== null ? criteriaIndex : this.onGetCriteria().length - 1);
    console.log(criteria);
    console.log(this.criteria.delete);
    this.ref.detectChanges();
  }

  onPushCriteria(criteria: any = null): void {
    this.onGetCriteria().push(this.onNewCriteria(criteria));
    this.onPushAssessments(this.onGetCriteria().length - 1);
  }

  onPopAssessments(index): void {
    const assessment = this.onGetAssessments(index).at(this.onGetAssessments(index).length - 1).value;
    const assessmentIndex = this.assessment.update.findIndex(i => +i.assessment_id === +assessment.assessment_id);
    if (assessmentIndex !== -1) {
      this.assessment.delete.push(assessment);
      this.assessment.update.splice(assessmentIndex, 1);
      this.onGetAssessments(index).removeAt(this.onGetAssessments(index).length - 1);
    }
  }

  onPushAssessments(index, assessment: any = null): void {
    const criteriaId = this.onGetCriteria().at(index).value.criteria_id;
    this.onGetAssessments(index).push(this.onNewAssessments({
      criteria_id: criteriaId,
      ...assessment,
    }));
  }

  onCancel(): void {
    this.router.navigate([`../../../../`], {relativeTo: this.route});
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
        if (res.status) {
          this.toastr.success(code.success.data_updated, code.success.success);
          this.onCancel();
        } else {
          this.toastr.danger(res.message, code.error.error);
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
