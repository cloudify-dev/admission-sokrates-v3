import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {LibraryService} from '../../../../@core/api/library.service';
import {code} from '../../../../@core/data/code';
import {LibraryCategoryModel} from '../../../../@core/data/library-category';

@Component({
  selector: 'skr-category-edit',
  templateUrl: './category-edit.component.html',
  styleUrls: ['./category-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CategoryEditComponent implements OnInit {

  data = null;
  form: FormGroup;
  error = null;
  categoryId = null;

  loading = {
    init: true,
    save: false,
    location: true,
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private libraryService: LibraryService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) {
    this.form = new FormGroup({
      location_id: new FormControl(null, {
        validators: [
          Validators.required,
        ],
      }),
      category_name: new FormControl(null, {
        validators: [
          Validators.required,
        ],
      }),
      category_description: new FormControl(null, null),
    });
  }

  ngOnInit(): void {
    this.getLocations();
    this.route.params
      .subscribe(params => {
        this.categoryId = params.categoryId;
        this.getCategory();
      });
  }

  getLocations() {
    this.libraryService.locationList(null)
      .subscribe(response => {
        if (response.status) {
          this.data = response.data;
        } else {
          this.error = response.message;
          this.toastr.danger(response.message);
        }
        this.loading.location = false;
        this.ref.detectChanges();
      }, error => {
        this.loading.init = false;
        this.loading.location = false;
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error);
      });
  }

  getCategory(): void {
    this.loading.init = true;
    this.libraryService.categoryDetail(this.categoryId)
      .subscribe(response => {
        if (response.status) {
          const category: LibraryCategoryModel = response.data;
          this.form.patchValue({
            location_id: +category.location_id,
            category_name: category.category_name,
            category_description: category.category_description,
          });
          // console.log(this.form.value);
        } else {
          this.error = response.message;
          this.toastr.danger(response.message);
        }
        this.loading.init = false;
      }, error => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error);
        this.loading.init = false;
      });

  }

  onSubmit($event) {
    if ($event) {
      if (this.form.invalid) return;
      this.loading.save = true;
      this.libraryService.categoryUpdate(
        this.categoryId,
        this.form.value,
      ).subscribe(response => {
        if (response.status) {
          this.toastr.success('Library Category Editted!', 'Success');
          this.onCancel();
        } else {
          this.error = response.message;
          this.toastr.danger(response.message);
        }
        this.loading.save = false;
      }, error => {
        this.loading.save = false;
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error);
      });
    }
  }

  onCancel() {
    this.router.navigate(['../../'], {relativeTo: this.route});
  }

  onChangeLocation(item): void {
    this.form.get('location_id').markAsTouched();
    this.form.get('location_id').setValue(item ? item.location_id : null);
  }
}
