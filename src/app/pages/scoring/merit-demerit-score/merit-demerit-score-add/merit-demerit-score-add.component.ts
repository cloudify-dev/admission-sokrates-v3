import {ScoringService} from './../../../../@core/api/scoring.service';
import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbDateService, NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';
import * as moment from 'moment';

@Component({
  selector: 'skr-merit-demerit-score-add',
  templateUrl: './merit-demerit-score-add.component.html',
  styleUrls: ['./merit-demerit-score-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MeritDemeritScoreAddComponent implements OnInit {

  paramForm: FormGroup;
  categoryType = ['Merit', 'Demerit'];

  loading = {
    loadData: false,
    save: false,
  };

  message = {
    error: null,
  };

  subscription = {
    score: null,
    save: null,
  };

  loaded = false;
  meritDemeritCategory = [];
  categories = [];
  subCategories = [];

  form: FormGroup;

  constructor(
    private dateService: NbDateService<Date>,
    private ref: ChangeDetectorRef,
    private route: ActivatedRoute,
    private router: Router,
    private toastr: NbToastrService,
    private scoringService: ScoringService,
  ) {
    this.paramForm = new FormGroup({
      academic_year: new FormControl(null),
    });
    this.form = new FormGroup({
      period_id: new FormControl(null),
      school_level_id: new FormControl(null),
      school_location_id: new FormControl(null),
      year_level_id: new FormControl(null),
      category_type: new FormControl({value: null, disabled: true}),
      class_id: new FormControl(null),
      merit_demerit_score: new FormArray([
        new FormGroup({
          student_id: new FormControl(null, Validators.required),
          category_name: new FormControl(null, Validators.required),
          merit_demerit_category_id: new FormControl(null, Validators.required),
          sub_category_name: new FormControl(null, Validators.required),
          sub_category_id: new FormControl(null, Validators.required),
          description: new FormControl(null),
          date: new FormControl(null, Validators.required),
          staff_id: new FormControl(null),
          score: new FormControl(null),
        }, Validators.required),
      ]),
    });
  }

  ngOnInit() {

  }

  onChangeAcademicYear(item) {
    this.paramForm.controls['academic_year'].setValue(item ? item.academic_year : null);

    this.form.controls['school_level_id'].setValue(null);
    this.form.controls['school_location_id'].setValue(null);
    this.form.controls['year_level_id'].setValue(null);
    this.form.controls['period_id'].setValue(item ? item.period_id : null);
    this.form.controls['class_id'].setValue(null);
    this.form.controls['category_type'].setValue(null);

    this.form.controls['category_type'].disable();
    this.loaded = false;
  }

  onChangeSchoolLevelAndLocation(item) {
    this.form.controls['school_level_id'].setValue(item ? item.school_level_id : null);
    this.form.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.form.controls['year_level_id'].setValue(null);
    this.form.controls['class_id'].setValue(null);
    this.form.controls['category_type'].setValue(null);

    this.form.controls['category_type'].disable();
    this.loaded = false;
  }

  onChangeYearLevel(item) {
    this.form.controls['year_level_id'].setValue(item ? item.year_level_id : null);

    this.form.controls['class_id'].setValue(null);
    this.form.controls['category_type'].setValue(null);

    this.form.controls['category_type'].disable();
    this.loaded = false;
  }

  onChangeClass(item) {
    this.form.controls['class_id'].setValue(item ? item.class_id : null);
    this.form.controls['category_type'].setValue(null);

    this.form.controls['category_type'].disable();
    if (this.form.controls['class_id'].value) {
      this.form.controls['category_type'].enable();
    }
    this.loaded = false;
  }

  onChangeDate(item, meritDemeritIdx) {
    this.getMeritDemeritScoreIndexOf(meritDemeritIdx).controls['date'].setValue(moment(new Date(item)).format('MMM DD, YYYY'));
    this.ref.detectChanges();
  }

  getMertiDemeritCategory() {
    this.loading.loadData = true;
    this.meritDemeritCategory = [];
    this.categories = [];
    this.subCategories = [];

    if (this.subscription.score) {
      this.subscription.score.unsubscribe();
    }
    this.subscription.score =
    this.scoringService.meritDemeritCategorySelectOptions({
      academic_year: this.paramForm.controls['academic_year'].value,
      school_location_id: this.form.controls['school_location_id'].value,
      category: this.form.controls['category_type'].value,
    }).subscribe(response => {
      this.loaded = true;
      if (response.status) {
        this.meritDemeritCategory = response.data;
        if (response.data.length) {
          this.categories = this.meritDemeritCategory.map(merit => {
            return {
              category_name: merit.category_name,
              merit_demerit_category_id: merit.merit_demerit_category_id,
            };
          });
        }
      } else {
        this.message.error = response.message;
        this.toastr.danger(response.message);
      }
      this.loading.loadData = false;
      this.ref.detectChanges();
    }, error => {
      this.message.error = code.error.internal_server_error;
      this.toastr.danger(code.error.internal_server_error);
      this.loading.loadData = false;
      this.ref.detectChanges();
    });
  }

  getMeritDemeritScore() {
    return <FormArray>this.form.controls['merit_demerit_score'];
  }

  getMeritDemeritScoreIndexOf(meritDemeritIdx) {
    return <FormGroup>this.getMeritDemeritScore().controls[`${meritDemeritIdx}`];
  }

  onChangeStudent(item, meritDemeritIdx) {
    this.getMeritDemeritScoreIndexOf(meritDemeritIdx).controls['student_id'].setValue(item ? item.student_id : null);
  }

  markTouchedStudent(meritDemeritIdx) {
    this.getMeritDemeritScoreIndexOf(meritDemeritIdx).controls['student_id'].markAsTouched();
  }

  onChangeCategory(item) {
    this.form.controls['category_type'].setValue(item ? item : null);
    this.getMeritDemeritScore().controls.forEach(i => {
      i.patchValue(null);
      i.markAsUntouched();
    });
    if (item) {
      this.getMertiDemeritCategory();
    }
    this.loaded = false;
  }

  onChangeCategoryName(item, meritDemeritIdx) {
    this.getMeritDemeritScoreIndexOf(meritDemeritIdx).controls['category_name'].setValue(item ? item.category_name : null);
    this.getMeritDemeritScoreIndexOf(meritDemeritIdx).controls['merit_demerit_category_id'].setValue(item ? item.merit_demerit_category_id : null);
    this.getMeritDemeritScoreIndexOf(meritDemeritIdx).controls['sub_category_id'].setValue(null);
    this.getMeritDemeritScoreIndexOf(meritDemeritIdx).controls['sub_category_name'].setValue(null);
    this.getMeritDemeritScoreIndexOf(meritDemeritIdx).controls['score'].setValue(null);

    this.subCategories = [];
    if (item) {
      const category = this.meritDemeritCategory.find(i => i.merit_demerit_category_id === item.merit_demerit_category_id);
      if (category) {
        category.sub_categories.forEach((subCategory, index) => {
          this.subCategories.push({
            sub_category_id: subCategory.sub_category_id,
            sub_category_name: subCategory.sub_category_name,
            score: category.score[index],
          });
        });
      }
    }
    this.ref.detectChanges();
  }

  markTouchedCategoryName(meritDemeritIdx) {
    this.getMeritDemeritScoreIndexOf(meritDemeritIdx).controls['category_name'].markAsTouched();
  }

  onChangeSubCategoryName(item, meritDemeritIdx) {
    this.getMeritDemeritScoreIndexOf(meritDemeritIdx).controls['sub_category_id'].setValue(item ? item.sub_category_id : null);
    this.getMeritDemeritScoreIndexOf(meritDemeritIdx).controls['sub_category_name'].setValue(item ? item.sub_category_name : null);
    this.getMeritDemeritScoreIndexOf(meritDemeritIdx).controls['score'].setValue(item ? item.score : null);
  }

  markTouchedSubCategoryName(meritDemeritIdx) {
    this.getMeritDemeritScoreIndexOf(meritDemeritIdx).controls['sub_category_name'].markAsTouched();
  }

  onChangeTeacher(item, meritDemeritIdx) {
    this.getMeritDemeritScoreIndexOf(meritDemeritIdx).controls['staff_id'].setValue(item ? item.staff_id : null);
  }

  onClickAddArray(): void {
    this.getMeritDemeritScore().push(this.AddFormArray());
  }

  onClickRemoveArray(): void {
    this.getMeritDemeritScore().removeAt(this.getMeritDemeritScore().length - 1);
  }

  AddFormArray() {
    return new FormGroup({
      student_id: new FormControl(null, Validators.required),
      category_name: new FormControl(null, Validators.required),
      merit_demerit_category_id: new FormControl(null, Validators.required),
      sub_category_name: new FormControl(null, Validators.required),
      sub_category_id: new FormControl(null, Validators.required),
      description: new FormControl(null),
      date: new FormControl(null, Validators.required),
      staff_id: new FormControl(null),
      score: new FormControl(null),
    }, Validators.required);
  }

  onSubmit() {
    if (this.form.invalid) {
      return;
    }
    this.loading.save = true;
    this.ref.detectChanges();

    if (this.subscription.save) {
      this.subscription.save.unsubscribe();
    }
    this.subscription.save =
    this.scoringService.meritDemeritScoreCreate(this.form.value).subscribe(response => {
      if (response.status) {
        this.toastr.success('Add Merit Demerit Score Data Success', 'Success');
        this.router.navigate(['../'], {relativeTo: this.route});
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
