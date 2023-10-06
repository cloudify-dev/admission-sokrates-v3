import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {ScoringService} from '../../../../@core/api/scoring.service';
import {NbStepperComponent, NbToastrService} from '@nebular/theme';
import {AcademicService} from '../../../../@core/api/academic.service';
import {code} from '../../../../@core/data/code';
import {CompetencyModel} from '../../../../@core/data/scoring';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'skr-competency-add',
  templateUrl: './competency-add.component.html',
  styleUrls: ['./competency-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompetencyAddComponent implements OnInit {

  form1: FormGroup;
  form2: FormGroup;
  form3: FormGroup;
  form4: FormGroup;

  competencyId = 0;
  competency = [];

  list = {
    year_levels: [],
    subjects: [],
    competency_calculations: [
      'average', 'maximum', 'modus', 'sum',
    ],
  };

  model = {
    year_levels: [],
    subjects: [],
  };

  loading = {
    get_year_levels: false,
    get_subjects: false,
    submit: false,
  };

  subscription = {
    get_year_levels: null,
    get_subjects: null,
    submit: null,
  };

  defaultData = {
    total_competency_level: 3,
    total_competency_each_level: 3,
  };

  canSubmit = true;

  constructor(
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private scoringService: ScoringService,
    private academicService: AcademicService,
  ) {
  }

  ngOnInit(): void {
    this.form1 = new FormGroup({
      academic_year: new FormControl(null, Validators.required),
      period_id: new FormControl(null, Validators.required),
      angkatan: new FormControl(null),
      school_location_id: new FormControl(null, Validators.required),
      school_level_id: new FormControl(null, Validators.required),
      year_level_and_subject_valid: new FormControl(false, Validators.requiredTrue),
    });

    this.form2 = new FormGroup({
      total_competency_level: new FormControl(this.defaultData.total_competency_level, {
        validators: [
          Validators.required,
          Validators.min(1),
          Validators.max(100),
        ],
      }),
      total_competency_each_level: new FormArray([]),
    });

    this.form3 = new FormGroup({
      competency_levels: new FormArray([]),
    });

    this.onChangeTotalCompetencyLevel(this.defaultData.total_competency_level);
    this.form2.controls['total_competency_level'].valueChanges
      .subscribe(res => {
        this.onChangeTotalCompetencyLevel(res);
      });
  }

  onChangeAcademicYear(event) {
    this.form1.get('academic_year').setValue(event ? event.academic_year : null);
    this.form1.get('period_id').setValue(event ? event.period_id : null);
    this.form1.get('angkatan').setValue(event ? event.angkatan : null);

    this.form1.get('school_location_id').setValue(null);
    this.form1.get('school_level_id').setValue(null);
    this.form1.get('year_level_and_subject_valid').setValue(false);
    this.model.year_levels = [];
    this.model.subjects = [];
  }

  onChangeSchoolLevel(event) {
    this.form1.get('school_location_id').setValue(event ? event.school_location_id : null);
    this.form1.get('school_level_id').setValue(event ? event.school_level_id : null);
    this.form1.get('year_level_and_subject_valid').setValue(false);
    this.model.year_levels = [];
    this.model.subjects = [];
    this.getYearLevels();
  }

  onChangeYearLevel(event) {
    this.form1.get('year_level_and_subject_valid').setValue(false);

    this.model.subjects = [];
    this.getSubjects();
  }

  onChangeSubject(event) {

    if (this.model.subjects.length >= 1) {
      this.form1.get('year_level_and_subject_valid').setValue(true);
    }
  }

  onChangeTotalCompetencyLevel(event) {
    if (isNaN(event)) {
      return;
    }

    (this.form2.controls['total_competency_each_level'] as FormArray).controls = [];
    for (let i = 0; i < event; i++) {
      (this.form2.controls['total_competency_each_level'] as FormArray).push(new FormGroup({
        value: new FormControl(this.defaultData.total_competency_each_level, {
          validators: [
            Validators.required,
            Validators.min(1),
            Validators.max(100),
          ],
        }),
      }));
    }
  }

  generateForm3() {

    const competencyNames = [
      ['1a', '1b', '1c'],
      ['1.1', '1.2', '1.3'],
      ['1.1.1', '1.1.2', '1.1.3'],
    ];

    const templateCompetencyName = (i, j) => {
      if (!competencyNames[i] || !competencyNames[i][j]) {
        return null;
      }
      return competencyNames[i][j];
    };

    (this.form3.controls['competency_levels'] as FormArray).controls = [];
    for (let i = 0; i < (this.form2.controls['total_competency_each_level'] as FormArray).length; i++) {
      const formArray = new FormArray([]);

      for (let j = 0; j < (this.form2.controls['total_competency_each_level'] as FormArray).at(i).get('value').value; j++) {

        formArray.push(new FormGroup({
          competency_name: new FormControl(
            templateCompetencyName(i, j),
            {
              validators: [
                Validators.required,
                Validators.minLength(1),
              ],
            },
          ),
          competency_description: new FormControl(null),
          competency_calculation: new FormControl('average', Validators.required),
          competency_weight: new FormControl(1, {
            validators: [
              Validators.required,
              Validators.min(0),
              Validators.max(100),
            ],
          }),
          competency_min_score: new FormControl(0, {
            validators: [
              Validators.required,
              Validators.min(0),
              Validators.max(100),
            ],
          }),
          competency_max_score: new FormControl(100, {
            validators: [
              Validators.required,
              Validators.min(0),
              Validators.max(100),
            ],
          }),
        }));
      }

      const formGroup = new FormGroup({
        competencies: formArray,
      });

      (this.form3.controls['competency_levels'] as FormArray).push(formGroup);
    }
  }

  stepperPrev(stepper: NbStepperComponent) {
    stepper.previous();
  }

  stepperNext(stepper: NbStepperComponent) {
    stepper.next();

    this.buildCompetency();
  }

  getYearLevels() {

    if (this.subscription.get_year_levels) {
      this.subscription.get_year_levels.unsubscribe();
    }

    this.loading.get_year_levels = true;

    this.subscription.get_year_levels = this.academicService.getFilteredYearLevels({
      academic_year: this.form1.get('academic_year').value,
      period_id: this.form1.get('period_id').value,
      angkatan: this.form1.get('angkatan').value,
      school_location_id: this.form1.get('school_location_id').value,
      school_level_id: this.form1.get('school_level_id').value,
      group_by_pathway: true,
    })
      .subscribe(res => {
        if (res.status) {
          this.list.year_levels = res.data;

          this.model.year_levels = res.data; // dummy
          this.onChangeYearLevel(res.data); // dummy

        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.get_year_levels = false;
        this.ref.markForCheck();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.get_year_levels = false;
        this.ref.markForCheck();
      });
  }

  getSubjects() {

    if (this.model.year_levels.length !== 1) {
      if (this.model.year_levels.length > 1) {
        this.form1.get('year_level_and_subject_valid').setValue(true);
      }
      return;
    }

    if (this.subscription.get_subjects) {
      this.subscription.get_subjects.unsubscribe();
    }

    this.loading.get_subjects = true;

    this.subscription.get_subjects = this.academicService.subjectSelectOption({
      academic_year: this.form1.get('academic_year').value,
      period_id: this.form1.get('period_id').value,
      angkatan: this.form1.get('angkatan').value,
      school_location_id: this.form1.get('school_location_id').value,
      school_level_id: this.form1.get('school_level_id').value,
      year_level_id: this.model.year_levels[0].year_level_id,
      pathway_id: this.model.year_levels[0].pathway_id,
    })
      .subscribe(res => {
        if (res.status) {
          this.list.subjects = res.data;
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.get_subjects = false;
        this.ref.markForCheck();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.get_subjects = false;
        this.ref.markForCheck();
      });
  }

  buildCompetency() {
    this.competency = [];
    const competencyLevels = this.form3.value.competency_levels;
    if (competencyLevels.length === 0 || competencyLevels[0].competencies.length === 0) {
      return;
    }

    this.competencyId = 0;
    const competencyNames = [
      ['1a', '1b', '1c'],
      ['1.1', '1.2', '1.3', '3.1', '3.2', '3.3', '4.1', '4.2', '4.3'],
      [
        '1.1.1', '1.1.2', '1.1.3', '1.2.1', '1.2.2', '1.2.3', '1.3.1', '1.3.2', '1.3.3',
        '3.1.1', '3.1.2', '3.1.3', '3.2.1', '3.2.2', '3.2.3', '3.3.1', '3.3.2', '3.3.3',
        '4.1.1', '4.1.2', '4.1.3', '4.2.1', '4.2.2', '4.2.3', '4.3.1', '4.3.2', '4.3.3',
      ],
    ];
    const isUsingDefault = this.checkIsUsingDefault();
    const competenciesTree = this.buildTree(-1, competencyLevels, null, competencyNames, isUsingDefault);

    const competenciesMap = new Array(competencyLevels.length);
    for (let i = 0; i < competencyLevels.length; ++i) {
      competenciesMap[i] = [];
    }

    this.flatten(0, competencyLevels.length, competenciesMap, competenciesTree);

    this.competency = competenciesMap;

    this.canSubmit = true;

    this.ref.markForCheck();
  }

  submitCompetency() {
    if (this.form3.invalid) {
      return;
    }

    if (this.subscription.submit && !this.subscription.submit.closed) {
      return;
    }

    this.loading.submit = true;

    this.subscription.submit = this.scoringService.competenciesSave({
      academic_year: this.form1.controls['academic_year'].value,
      period_id: this.form1.controls['period_id'].value,
      angkatan: this.form1.controls['angkatan'].value,
      school_level_relation_ids: this.model.year_levels.map(i => i.school_level_relation_id),
      subject_ids: this.model.subjects.map(i => i.subject_id),
      competency: this.competency,
    })
      .subscribe(res => {
        if (res.status) {
          this.toastr.success(code.success.data_saved, code.success.success);
          this.router.navigate(['.'], {relativeTo: this.route.parent});
          return;
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.submit = false;
        this.ref.markForCheck();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.submit = false;
        this.ref.markForCheck();
      });
  }

  buildTree(
    competencyLevelCurrent = -1,
    competencyLevels = [],
    parentId = null,
    competencyNames,
    isUsingDefault,
  ) {
    ++competencyLevelCurrent;
    if (!competencyLevels[competencyLevelCurrent]) {
      return [];
    }

    return competencyLevels[competencyLevelCurrent].competencies.map(i => {
      ++this.competencyId;

      const obj = {
        ...i,
        rowspan: 1,
        colspan: 1,
        parent_id: parentId,
        competency_level: competencyLevelCurrent + 1,
        competency_id: this.competencyId,
        children: this.buildTree(
          competencyLevelCurrent,
          competencyLevels,
          this.competencyId,
          competencyNames,
          isUsingDefault,
        ),
      };

      if (isUsingDefault) { // ini bakal ngecheck, pake template default atau udah diubah
        if (competencyNames[competencyLevelCurrent] && competencyNames[competencyLevelCurrent][0]) {
          obj.competency_name = competencyNames[competencyLevelCurrent][0];
          if (competencyNames[competencyLevelCurrent].length >= 0) {
            (competencyNames[competencyLevelCurrent] as Array<string>).splice(0, 1);
          }
        }
      }

      return obj;
    });
  }

  checkIsUsingDefault() {
    let isUsingDefault = true;
    if (this.defaultData.total_competency_level !== this.form3.value.competency_levels.length) {
      isUsingDefault = false;
    }

    if (!((this.form2.controls['total_competency_each_level'] as FormArray)
      .value
      .every(i => i.value === this.defaultData.total_competency_each_level))) {
      isUsingDefault = false;
    }

    return isUsingDefault;
  }

  flatten(
    level: number,
    totalLevel: number,
    competenciesMap: Array<Array<CompetencyModel>>,
    competenciesTree: Array<CompetencyModel>,
  ) {

    if (competenciesTree.length === 0 && level < totalLevel) {
      if (level !== 0) {
        competenciesMap[level - 1][competenciesMap[level - 1].length - 1]
          .rowspan = totalLevel - level + 1;
      }

      return 1;
    }

    let colspan = 0;
    for (const competency of competenciesTree) {
      const countMap = competenciesMap[level].length;

      competenciesMap[level].push(competency);
      competenciesMap[level][countMap].colspan = this.flatten(
        level + 1,
        totalLevel,
        competenciesMap,
        competency.children,
      );

      colspan += competenciesMap[level][countMap].colspan;

      if (competency.children.length === 0) {
        competenciesMap[level][countMap].has_child = false;
      }

      delete competenciesMap[level][countMap].children;
    }

    return colspan || 1;
  }

  saveDraftComplete(event: boolean) {
    this.canSubmit = event;
  }

}
