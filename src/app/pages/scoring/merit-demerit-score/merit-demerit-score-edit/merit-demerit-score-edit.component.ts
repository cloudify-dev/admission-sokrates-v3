import {ScoringService} from './../../../../@core/api/scoring.service';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-merit-demerit-score-edit',
  templateUrl: './merit-demerit-score-edit.component.html',
  styleUrls: ['./merit-demerit-score-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MeritDemeritScoreEditComponent implements OnInit {

  datas = null;
  academicYear = null;
  schoolLocationId = null;
  categoryType = null;
  className = null;
  studentName = null;
  score = null;

  meritDemeritCategory = [];
  categories = [];
  subCategories = [];

  pk = null;
  sk = null;

  loading = {
    loadData: null,
    save: null,
  };

  message = {
    error: null,
  };

  subscription = {
    category: null,
    score: null,
    save: null,
  };

  meritDemeritScoreId = null;

  form: FormGroup;

  constructor(
    private ref: ChangeDetectorRef,
    private route: ActivatedRoute,
    private router: Router,
    private toastr: NbToastrService,
    private scoringService: ScoringService,
  ) {
    this.form = new FormGroup({
      category_name: new FormControl(null, Validators.required),
      merit_demerit_category_id: new FormControl(null, Validators.required),
      sub_category_name: new FormControl(null, Validators.required),
      sub_category_id: new FormControl(null, Validators.required),
      description: new FormControl(null),
      staff_id: new FormControl(null),
      score: new FormControl(null),
      pk: new FormControl(null),
      sk: new FormControl(null),
    });
  }

  ngOnInit() {
    this.route.params
      .subscribe(async params => {
        this.pk = params.pk;
        this.sk = params.sk;
        this.getMeritDemeritScore();
      });
  }

  getMeritDemeritScore() {
    this.loading.loadData = true;
    this.meritDemeritCategory = [];
    this.categories = [];
    this.subCategories = [];

    if (this.subscription.score) {
      this.subscription.score.unsubscribe();
    }
    this.subscription.score =
    this.scoringService.meritDemeritScoreDetail({
      pk: this.pk,
      sk: this.sk,
    }).subscribe(async response => {

      if (response.status) {
        this.datas = response.data;
        this.academicYear = this.datas.academic_year;
        this.schoolLocationId = this.datas.school_location_id;
        this.categoryType = this.datas.category_type;
        this.className = this.datas.class_name;
        this.studentName = this.datas.student_name;
        this.score = this.datas.score;

        this.form.patchValue({
          category_name: this.datas.category_name,
          merit_demerit_category_id: this.datas.merit_demerit_category_id,
          sub_category_name: this.datas.sub_category_name,
          sub_category_id: this.datas.sub_category_id,
          description: this.datas.description,
          staff_id: this.datas.staff_id,
          score: this.datas.score,
          pk: this.pk,
          sk: this.sk,
        });
        await this.getMeritDemeritCategory();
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

  getMeritDemeritCategory() {
    if (this.subscription.category) {
      this.subscription.category.unsubscribe();
    }
    this.subscription.category =
    this.scoringService.meritDemeritCategorySelectOptions({
      academic_year: this.academicYear,
      school_location_id: this.schoolLocationId,
      category: this.categoryType,
    }).subscribe(response => {
      if (response.status) {
        this.meritDemeritCategory = response.data;
        if (response.data.length) {
          this.categories = this.meritDemeritCategory.map(merit => {
            return {
              category_name: merit.category_name,
              merit_demerit_category_id: merit.merit_demerit_category_id,
            };
          });
          const category = this.meritDemeritCategory.find(i => {
            return i.merit_demerit_category_id === this.form.controls['merit_demerit_category_id'].value;
          });
          if (category) {
            const subCategories = [];
            category.sub_categories.forEach((subCategory, index) => {
              subCategories.push({
                sub_category_id: subCategory.sub_category_id,
                sub_category_name: subCategory.sub_category_name,
                score: category.score[index],
              });
            });
            this.subCategories = subCategories;
          }
        }
        this.ref.detectChanges();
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

  onChangeCategoryName(item) {
    this.form.controls['category_name'].setValue(item ? item.category_name : null);
    this.form.controls['merit_demerit_category_id'].setValue(item ? item.merit_demerit_category_id : null);
    this.form.controls['sub_category_id'].setValue(null);
    this.form.controls['sub_category_name'].setValue(null);
    this.form.controls['score'].setValue(null);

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
  }

  markTouchedCategoryName() {
    this.form.controls['category_name'].markAsTouched();
  }


  onChangeSubCategoryName(item) {
    this.form.controls['sub_category_id'].setValue(item ? item.sub_category_id : null);
    this.form.controls['sub_category_name'].setValue(item ? item.sub_category_name : null);
    this.form.controls['score'].setValue(item ? item.score : null);

  }

  markTouchedSubCategoryName() {
    this.form.controls['sub_category_name'].markAsTouched();
  }

  onChangeTeacher(item) {
    this.form.controls['staff_id'].setValue(item ? item.staff_id : null);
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
    this.scoringService.meritDemeritScoreUpdate(this.form.value)
      .subscribe(response => {
        if (response.status) {
          if (response.message.toString() === 'success') {
            this.toastr.success('Edit Merit Demerit Score Data Success', 'Success');
            this.router.navigate(['../../../'], {relativeTo: this.route});
          } else {
            this.toastr.warning(response.message, 'Warning');
          }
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
      });


  }

}
