import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {Observable, of} from 'rxjs';
import {LibraryService} from '../../../../@core/api/library.service';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-category-add',
  templateUrl: './category-add.component.html',
  styleUrls: ['./category-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CategoryAddComponent implements OnInit {

  data = null;
  form: FormGroup;
  filteredNgModelOptions$: Observable<string[]>;
  value: string;
  error = null;

  loading = {
    init: false,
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
    this.filteredNgModelOptions$ = of(this.data);
  }

  errorMessage(): void {
    this.error = code.error.internal_server_error;
    this.toastr.danger(code.error.internal_server_error);
    this.loading.init = false;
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
        this.loading.location = false;
        this.errorMessage();
      });
  }

  onSubmit($event): void {
    if (this.form.invalid) return;
    // console.log(this.form.value);
    this.loading.init = true;
    this.loading.save = true;
    this.libraryService.categorySave(
      this.form.value,
    ).subscribe(response => {
      if (response.status) {
        this.toastr.success('Library Category Added!', 'Success');
        this.router.navigate(['../'], {relativeTo: this.route});
      } else {
        this.error = response.message;
        this.toastr.danger(response.message);
      }
      this.loading.init = false;
      this.loading.save = false;
    }, error => {
      this.loading.save = false;
      this.errorMessage();
    });
  }

  onCancel(): void {
    this.router.navigate([`../`], {relativeTo: this.route});
  }

  onChangeLocation(item): void {
    this.form.get('location_id').markAsTouched();
    this.form.get('location_id').setValue(item ? item.location_id : null);
  }
}
