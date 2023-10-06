import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {ScoringService} from '../../../../@core/api/scoring.service';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-merit-demerit-category-add',
  templateUrl: './merit-demerit-category-add.component.html',
  styleUrls: ['./merit-demerit-category-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MeritDemeritCategoryAddComponent implements OnInit {

  form: FormGroup;
  otherForm = {
    period_id: null,
    angkatan: null,
  };

  meritDemerits = ['Merit', 'Demerit'];

  subscription = {
    save: null,
  };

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
      academic_year: new FormControl(null, Validators.required),
      school_location_id: new FormControl(null, Validators.required),
      category_type: new FormControl(null, Validators.required),
      category: new FormArray([
        new FormGroup({
          category_name: new FormControl(null, Validators.required),
          sub_category: new FormArray([
            new FormGroup({
              sub_category_name: new FormControl(null, Validators.required),
              score: new FormControl(null, Validators.required),
            }),
          ]),
        }),
      ]),
    });
  }

  ngOnInit() {
  }

  onChangeAcademicYear(item) {
    this.form.controls['academic_year'].setValue(item ? item.academic_year : null);
    this.otherForm.period_id = item ? item.period_id : null;
    this.otherForm.angkatan = item ? item.angkatan : null;

    this.form.controls['school_location_id'].setValue(null);
  }

  onChangeSchoolAndLocation(item) {
    this.form.controls['school_location_id'].setValue(item ? item.school_location_id : null);
  }

  getCategory() {
    return <FormArray>this.form.controls['category'];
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
      sub_category: new FormArray([
        new FormGroup({
          sub_category_name: new FormControl(null, Validators.required),
          score: new FormControl(null, Validators.required),
        }),
      ]),
    });
  }

  AddSubCategory() {
    return new FormGroup({
      sub_category_name: new FormControl(null, Validators.required),
      score: new FormControl(null, Validators.required),
    });
  }

  onClickRemoveCategory(): void {
    this.getCategory().removeAt(this.getCategory().length - 1);
  }

  onClickRemoveSubCategory(index): void {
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
      .scoringService.meritDemeritCategoryCreate(this.form.value).subscribe(response => {
      if (response.status) {
        this.toastr.success('Add merit demerit data success', 'Success');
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
