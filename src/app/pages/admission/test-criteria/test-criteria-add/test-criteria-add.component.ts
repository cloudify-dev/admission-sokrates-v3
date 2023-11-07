import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {AdmissionService} from '../../../../@core/api/admission.service';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-test-criteria-add',
  templateUrl: './test-criteria-add.component.html',
  styleUrls: ['./test-criteria-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestCriteriaAddComponent implements OnInit {

  subscriber = {
    save: null,
  };

  loading = {
    save: false,
  };

  error = null;
  testCriteriaForm: FormGroup;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private admissionService: AdmissionService,
    private ref: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.initTestCriteriaForm();
  }

  initTestCriteriaForm() {
    this.testCriteriaForm = new FormGroup({
      academic_year: new FormControl(null, Validators.required),
      school_location_id: new FormControl(null),
      school_level_id: new FormControl(null, Validators.required),
      criteria: new FormArray([
        this.onNewCriteria(),
      ]),
    });
  }

  onNewCriteria(criteria: any = null): FormGroup {
    if (criteria !== null) {
      return new FormGroup({
        'criteria_name': new FormControl(criteria ? criteria.criteria_name : null, Validators.required),
        'criteria_min_score': new FormControl(criteria ? criteria.criteria_min_score : null, Validators.required),
        'assessments': new FormArray([]),
      });
    } else {
      return new FormGroup({
        'criteria_name': new FormControl(criteria ? criteria.criteria_name : null, Validators.required),
        'criteria_min_score': new FormControl(criteria ? criteria.criteria_min_score : null, Validators.required),
        'assessments': new FormArray([
          this.onNewAssessments(),
        ]),
      });
    }
  }

  onNewAssessments(assessment: any = null): FormGroup {
    return new FormGroup({
      'assessment_name': new FormControl(assessment ? assessment.assessment_name : null, Validators.required),
    });
  }

  onGetCriteria(): FormArray {
    return (this.testCriteriaForm.controls['criteria']) as FormArray;
  }

  onGetAssessments(index): FormArray {
    return this.onGetCriteria().at(index).get('assessments') as FormArray;
  }

  onPopCriteria(): void {
    this.onGetCriteria().removeAt(
      this.onGetCriteria().length - 1,
    );
  }

  onPushCriteria(criteria: any = null): void {
    this.onGetCriteria().push(
      this.onNewCriteria(criteria),
    );
  }

  onPopAssessments(index): void {
    this.onGetAssessments(index).removeAt(
      this.onGetAssessments(index).length - 1,
    );
  }

  onPushAssessments(index, assessment: any = null): void {
    this.onGetAssessments(index).push(
      this.onNewAssessments(assessment),
    );
  }

  onChangeAcademicYear(item): void {
    this.testCriteriaForm.controls['academic_year'].markAsTouched();
    this.testCriteriaForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);

    this.testCriteriaForm.controls['school_level_id'].setValue(null);
    this.testCriteriaForm.controls['school_location_id'].setValue(null);
  }

  onChangeSchoolLevelAndLocation(item): void {
    this.testCriteriaForm.controls['school_level_id'].markAsTouched();
    this.testCriteriaForm.controls['school_level_id'].setValue(item ? +item.school_level_id : null);

    this.testCriteriaForm.controls['school_location_id'].markAsTouched();
    this.testCriteriaForm.controls['school_location_id'].setValue(item ? +item.school_location_id : null);
  }

  onCancel(): void {
    this.router.navigate([`../`], {relativeTo: this.route});
  }

  onSubmit(): void {
    if (this.testCriteriaForm.invalid) {
      return;
    }

    if (this.subscriber.save) {
      this.subscriber.save.unsubscribe();
    }

    this.loading.save = true;
    this.subscriber.save =
      this
        .admissionService
        .criteriaAdd(this.testCriteriaForm.value)
        .subscribe(res => {
          if (res.status) {
            this.toastr.success(code.success.data_saved, code.success.success);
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
