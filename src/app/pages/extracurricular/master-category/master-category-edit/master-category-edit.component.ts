import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {ExtracurricularService} from '../../../../@core/api/extracurricular.service';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-master-category-edit',
  templateUrl: './master-category-edit.component.html',
  styleUrls: ['./master-category-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasterCategoryEditComponent implements OnInit {

  form: FormGroup;
  error = null;
  category_id = null;
  isLoading = true;
  categories = null;
  valid = true;
  isSaving = false;
  categoryStatus = 'Active';

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private extracurricularService: ExtracurricularService,
    private ref: ChangeDetectorRef,
  ) {
  }

  ngOnInit(): void {
    this.initForm();
    this.route.params
      .subscribe(params => {
        this.category_id = +params.category_id;
        this.getCategory(this.category_id);
      });
  }

  initForm(): void {
    this.form = new FormGroup({
      category_name: new FormControl(null, Validators.required),
      category_description: new FormControl(null, Validators.required),
      is_active: new FormControl(false, Validators.required),
    });
  }

  getExculCategoryList(): void {
    this.extracurricularService.selectExculCategories()
      .subscribe(res => {
        if (res.status) {
          this.categories = res.data;
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.ref.detectChanges();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      });
  }

  onChangeExculCategory(): void {
    const categoryName = this.form.get('category_name').value;
    if (this.categories) {
      const index = this.categories.findIndex(i => i.category_name === categoryName);
      if (index >= 0) {
        this.toastr.warning('Data already exists', code.warning.warning);
        this.valid = false;
      } else {
        this.valid = true;
      }
    }
  }

  getCategory(id: number): void {
    this.isLoading = true;
    this.extracurricularService.masterCategoryDetail(id)
      .subscribe(response => {
        if (response.status) {
          const category = response.data;
          this.form.patchValue({
            category_name: category.category_name,
            category_description: category.category_description,
            is_active: category.is_active,
          });
          this.getExculCategoryList();
        } else {
          this.error = response.message;
          this.toastr.danger(response.message);
        }
        this.isLoading = false;
        this.ref.detectChanges();
      }, error => {
        this.isLoading = false;
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
      });
  }

  onCheckStatusToggle(status) {
    this.form.controls['is_active'].setValue(status ? true : false);
    this.categoryStatus = status ? 'Active' : 'Inactive';
  }

  onCheckStatus() {
    return this.form.value.is_active === true;
  }

  onSubmit($event): void {
    if ($event) {
      if (this.form.invalid) return;
      this.isSaving = true;
      this.extracurricularService.masterCategoryUpdate(
        this.category_id,
        this.form.value)
        .subscribe(response => {
          if (response.status) {
            this.isSaving = false;
            this.toastr.success('Berhasil simpan data', 'Success');
            this.router.navigate(['../../'], {relativeTo: this.route});
          } else {
            this.error = response.message;
            this.toastr.danger(response.message);
          }
          this.isSaving = false;
          this.ref.detectChanges();
        }, error => {
          this.isSaving = false;
          this.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
        });
    }
  }

  onCancel(): void {
    this.router.navigate([`../`], {relativeTo: this.route});
  }
}
