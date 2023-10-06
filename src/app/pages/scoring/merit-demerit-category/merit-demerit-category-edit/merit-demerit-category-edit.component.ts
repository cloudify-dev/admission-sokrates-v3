import {ScoringService} from './../../../../@core/api/scoring.service';
import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-merit-demerit-category-edit',
  templateUrl: './merit-demerit-category-edit.component.html',
  styleUrls: ['./merit-demerit-category-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MeritDemeritCategoryEditComponent implements OnInit {

  form: FormGroup;

  academicYear: string;
  schoolShortName: string;
  categoryType: string;
  schoolLocationId: number;
  meritDemeritCategoryId: number;

  pk: string;
  sk: string;

  deletedItems = [];

  loading = {
    loadData: null,
    save: null,
  };

  message = {
    error: null,
  };

  subscription = {
    loadData: null,
    save: null,
  };

  datas = null;

  constructor(
    private ref: ChangeDetectorRef,
    private route: ActivatedRoute,
    private router: Router,
    private toastr: NbToastrService,
    private scoringService: ScoringService,
  ) {
    this.form = new FormGroup({
      category: new FormArray([]),
    });
  }

  ngOnInit() {
    this.route.params
      .subscribe(params => {
        this.pk = params.pk;
        this.sk = params.sk;
        this.getMeritDemerit();
      });
  }

  getMeritDemerit() {
    this.loading.loadData = true;
    if (this.subscription.loadData) {
      this.subscription.loadData.unsubscribe();
    }
    this.subscription.loadData = this
      .scoringService.meritDemeritCategoryDetail({
      pk: this.pk,
      sk: this.sk,
    }).subscribe(response => {

      if (response.status) {
        this.datas = response.data;

        this.academicYear = this.datas.academic_year;
        this.categoryType = this.datas.category_type;
        this.schoolShortName = this.datas.school_short_name;
        this.schoolLocationId = this.datas.school_location_id;
        this.meritDemeritCategoryId = this.datas.merit_demerit_category_id;

        this.onClickAddCategory();

        for (let i = 0; i < this.datas.sub_category.length - 1; i++) {
          this.onClickAddSubCategory(0);
        }

        this.getCategoryIndexOf(0).patchValue({
          category_name: this.datas.category_name,
          merit_demerit_category_id: this.meritDemeritCategoryId,
        });

        this.getSubCategory(0).patchValue(this.datas.sub_category);

      } else {
        this.message.error = response.message;
        this.toastr.danger(response.message);
      }
      this.loading.loadData = false;
      this.ref.detectChanges();
    }, error => {
      this.message.error = code.error.internal_server_error;
      this.toastr.danger(code.error.internal_server_error);
      this.ref.detectChanges();
      this.loading.loadData = false;
    });

  }

  getCategory() {
    return <FormArray>this.form.controls['category'];
  }

  getCategoryIndexOf(index) {
    return <FormGroup>this.getCategory().controls[`${index}`];
  }

  getSubCategory(index) {
    return <FormArray>(<FormGroup>this.getCategory().controls[`${index}`]).controls['sub_category'];
  }

  onClickAddCategory() {
    this.getCategory().push(this.AddCategory());
    this.ref.detectChanges();
  }

  onClickAddSubCategory(index) {
    this.getSubCategory(index).push(this.AddSubCategory());
    this.ref.detectChanges();
  }

  AddCategory() {
    return new FormGroup({
      category_name: new FormControl(null, Validators.required),
      merit_demerit_category_id: new FormControl(null),
      sub_category: new FormArray([
        new FormGroup({
          sub_category_name: new FormControl(null, Validators.required),
          score: new FormControl(null, Validators.required),
          sub_category_id: new FormControl(null),
        }),
      ]),
    });
  }

  AddSubCategory() {
    return new FormGroup({
      sub_category_name: new FormControl(null, Validators.required),
      score: new FormControl(null, Validators.required),
      sub_category_id: new FormControl(null),
    });
  }

  onClickRemoveCategory(): void {
    this.getCategory().removeAt(this.getCategory().length - 1);
  }

  onClickRemoveSubCategory(index): void {
    const removedSubCategory = this.getSubCategory(index).controls[`${this.getSubCategory(index).length - 1}`].value;
    const removedCategoryId = this.getCategoryIndexOf(index).controls['merit_demerit_category_id'].value;
    this.deletedItems.push({
      sub_category_id: removedSubCategory.sub_category_id,
      merit_demerit_category_id: removedCategoryId,
    });

    this.getSubCategory(index).removeAt(this.getSubCategory(index).length - 1);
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
    this.subscription.save = this
      .scoringService.meritDemeritCategoryUpdate(
      {
        ...this.form.value,
        academic_year: this.academicYear,
        school_location_id: this.schoolLocationId,
        category_type: this.categoryType,
        deleted_items: this.deletedItems,
      },
    )
      .subscribe(response => {
        if (response.status) {
          if (response.message.toString() === 'success') {
            this.toastr.success('Edit merit demerit data success', 'Success');
            this.router.navigate([`../../../`], {relativeTo: this.route});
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
