import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {ExtracurricularService} from '../../../../@core/api/extracurricular.service';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-master-category-add',
  templateUrl: './master-category-add.component.html',
  styleUrls: ['./master-category-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class MasterCategoryAddComponent implements OnInit {

  form: FormGroup;
  error = null;
  isLoading = false;
  isSaving = false;
  valid = true;
  categories = null;
  categoryStatus = 'Inactive';

  subscriber = {
    save: null,
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private exculService: ExtracurricularService,
    private ref: ChangeDetectorRef,
  ) {
  }

  ngOnInit(): void {
    this.initForm();
    this.getExculCategoryList();
  }

  initForm(): void {
    this.form = new FormGroup({
      category_name: new FormControl(null, Validators.required),
      category_description: new FormControl(null, Validators.required),
      is_active: new FormControl(false, Validators.required),
    });
  }

  getExculCategoryList(): void {
    this.exculService.selectExculCategories()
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

  onCheckStatusToggle(status) {
    this.form.controls['is_active'].setValue(status ? true : false);
    this.categoryStatus = status ? 'Active' : 'Inactive';
  }

  onSubmit($event): void {
    if ($event) {
      if (this.form.invalid) return;
      this.isLoading = true;
      this.isSaving = true;

      if (this.subscriber.save) {
        this.subscriber.save.unsubscribe();
      }

      this.subscriber.save = this.exculService.masterCategoryCreate(this.form.value)
        .subscribe(response => {
          if (response.status) {
            this.toastr.success('Berhasil simpan data', 'Success');
            this.onCancel();
          } else {
            this.error = response.message;
            this.toastr.danger(response.message);
          }
          this.isLoading = false;
          this.isSaving = false;
          this.ref.detectChanges();
        }, error => {
          this.isLoading = false;
          this.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
        });
    }
  }

  onCancel(): void {
    this.router.navigate([`../`], {relativeTo: this.route});
  }
}
