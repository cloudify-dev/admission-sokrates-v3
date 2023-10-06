import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbToastrService } from '@nebular/theme';
import { ScoringService } from '../../../../@core/api/scoring.service';
import { code } from '../../../../@core/data/code';

@Component({
  selector: 'skr-competency-add-from-existing',
  templateUrl: './competency-add-from-existing.component.html',
  styleUrls: ['./competency-add-from-existing.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompetencyAddFromExistingComponent implements OnInit {
  form: FormGroup;

  loading = {
    save: false,
  };

  message = {
    error: null,
  };

  constructor(
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private route: ActivatedRoute,
    private router: Router,
    private scoringService: ScoringService,
  ) {
    this.form = new FormGroup({
      from: new FormGroup({
        academic_year: new FormControl(null, Validators.required),
        period_id: new FormControl(null, Validators.required),
        school_location_id: new FormControl(null, Validators.required),
        school_level_id: new FormControl(null, Validators.required),
        year_level_id: new FormControl(null, Validators.required),
        pathway_id: new FormControl(null, Validators.required),
        subject_id: new FormControl(null, Validators.required),
        school_level_relation_id: new FormControl(null, Validators.required),
      }, Validators.required),
      to: new FormGroup({
        academic_year: new FormControl(null, Validators.required),
        period_id: new FormControl(null, Validators.required),
        school_location_id: new FormControl(null, Validators.required),
        school_level_id: new FormControl(null, Validators.required),
        year_level_ids: new FormArray([], Validators.required),
        pathway_ids: new FormArray([], Validators.required),
        subject_ids: new FormArray([]),
        school_level_relation_ids: new FormArray([], Validators.required),
      }, Validators.required),
    });
  }

  ngOnInit() {
  }

  getFromForm() {
    return <FormGroup>this.form.controls['from'];
  }

  getToForm() {
    return <FormGroup>this.form.controls['to'];
  }

  getToYearLevelIds() {
    return <FormArray>this.getToForm().controls['year_level_ids'];
  }

  getToPathwayIds() {
    return <FormArray>this.getToForm().controls['pathway_ids'];
  }

  getToSchoolLevelRelationIds() {
    return <FormArray>this.getToForm().controls['school_level_relation_ids'];
  }

  getToSubjectIds() {
    return <FormArray>this.getToForm().controls['subject_ids'];
  }

  onChangeFromAcademicYear(item) {
    this.getFromForm().controls['academic_year'].setValue(item ? item.academic_year : null);
    this.getFromForm().controls['period_id'].setValue(item ? item.period_id : null);

    this.getFromForm().controls['school_location_id'].setValue(null);
    this.getFromForm().controls['school_level_id'].setValue(null);
    this.getFromForm().controls['year_level_id'].setValue(null);
    this.getFromForm().controls['pathway_id'].setValue(null);
    this.getFromForm().controls['subject_id'].setValue(null);
    this.getFromForm().controls['school_level_relation_id'].setValue(null);
  }

  onChangeFromSchoolLevelAndLocation(item) {
    this.getFromForm().controls['school_location_id'].setValue(item ? item.school_location_id : null);
    this.getFromForm().controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.getFromForm().controls['year_level_id'].setValue(null);
    this.getFromForm().controls['pathway_id'].setValue(null);
    this.getFromForm().controls['subject_id'].setValue(null);
    this.getFromForm().controls['school_level_relation_id'].setValue(null);
  }

  onChangeFromYearLevel(item) {
    this.getFromForm().controls['year_level_id'].setValue(item ? item.year_level_id : null);
    this.getFromForm().controls['pathway_id'].setValue(item ? item.pathway_id : null);
    this.getFromForm().controls['school_level_relation_id'].setValue(item ? item.school_level_relation_id : null);

    this.getFromForm().controls['subject_id'].setValue(null);
  }

  onChangeFromSubject(item) {
    this.getFromForm().controls['subject_id'].setValue(item ? item.subject_id : null);
  }

  onChangeToAcademicYear(item) {
    this.getToForm().controls['academic_year'].setValue(item ? item.academic_year : null);
    this.getToForm().controls['period_id'].setValue(item ? item.period_id : null);

    this.getToForm().controls['school_location_id'].setValue(null);
    this.getToForm().controls['school_level_id'].setValue(null);
    this.getToYearLevelIds().clear();
    this.getToPathwayIds().clear();
    this.getToSchoolLevelRelationIds().clear();
    this.getToSubjectIds().clear();
  }

  onChangeToSchoolLevelAndLocation(item) {
    this.getToForm().controls['school_location_id'].setValue(item ? item.school_location_id : null);
    this.getToForm().controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.getToYearLevelIds().clear();
    this.getToPathwayIds().clear();
    this.getToSchoolLevelRelationIds().clear();
    this.getToSubjectIds().clear();
  }

  onChangeToYearLevel(item) {
    this.getToYearLevelIds().clear();
    this.getToPathwayIds().clear();
    this.getToSchoolLevelRelationIds().clear();
    if (item.length) {
      item.forEach(i => {
        this.getToYearLevelIds().push(new FormControl(i.year_level_id));
        this.getToPathwayIds().push(new FormControl(i.pathway_id));
        this.getToSchoolLevelRelationIds().push(new FormControl(i.school_level_relation_id));
      });
    }

    this.getToSubjectIds().clear();
  }

  onChangeToSubject(item) {
    this.getToSubjectIds().clear();
    if (item.length) {
      item.forEach(i => {
        this.getToSubjectIds().push(new FormControl(i.subject_id));
      });
    }
  }

  onSubmit() {
    if (this.form.invalid) {
      return;
    }
    this.loading.save = true;
    this.ref.detectChanges();
    this.scoringService.competenciesAddExisting(this.form.value).subscribe(response => {
      if (response.status) {
        this.toastr.success('Add Existing Report Additional Category Data Success', 'Success');
        this.router.navigate([`../`], {relativeTo: this.route});
      } else {
        this.message.error = response.message;
        this.toastr.danger(response.message);

      }
      this.loading.save = false;
      this.ref.detectChanges();
    }, error => {
      this.message.error = code.error.internal_server_error;
      this.toastr.danger(code.error.internal_server_error);
      this.loading.save = false;
      this.ref.detectChanges();
    });

  }
}
