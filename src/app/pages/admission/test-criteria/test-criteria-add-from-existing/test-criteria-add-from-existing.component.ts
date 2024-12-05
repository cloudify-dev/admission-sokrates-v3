import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {AdmissionService} from '../../../../@core/api/admission.service';
import Swal from 'sweetalert2';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-test-criteria-add-from-existing',
  templateUrl: './test-criteria-add-from-existing.component.html',
  styleUrls: ['./test-criteria-add-from-existing.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestCriteriaAddFromExistingComponent implements OnInit {

  loading = {
    save: false,
  };

  subscriber = {
    save: null,
  };

  error = null;
  form: FormGroup;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private admissionService: AdmissionService,
    private ref: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.form = new FormGroup({
      origin_academic_year: new FormControl(null, Validators.required),
      origin_school_level_id: new FormControl(null, Validators.required),
      origin_school_location_id: new FormControl(null, Validators.required),
      destination_academic_year: new FormControl(null, Validators.required),
      destination_school_level_id: new FormControl(null, Validators.required),
      destination_school_location_id: new FormControl(null, Validators.required),
    });
  }

  onChangeAcademicYear(item, tag: string): void {
    if (tag === 'origin') {
      this.form.controls['origin_academic_year'].markAsTouched();
      this.form.controls['origin_academic_year'].setValue(item ? item.academic_year_val : null);

      this.form.controls['origin_school_level_id'].setValue(null);
      this.form.controls['origin_school_location_id'].setValue(null);
      return;
    }

    this.form.controls['destination_academic_year'].markAsTouched();
    this.form.controls['destination_academic_year'].setValue(item ? item.academic_year_val : null);

    this.form.controls['destination_school_level_id'].setValue(null);
    this.form.controls['destination_school_location_id'].setValue(null);
  }

  onChangeSchoolLevelAndLocation(item, tag: string): void {
    if (tag === 'origin') {
      this.form.controls['origin_school_level_id'].markAsTouched();
      this.form.controls['origin_school_level_id'].setValue(item ? item.school_level_id : null);

      this.form.controls['origin_school_location_id'].markAsTouched();
      this.form.controls['origin_school_location_id'].setValue(item ? item.school_location_id : null);
      return;
    }

    this.form.controls['destination_school_level_id'].markAsTouched();
    this.form.controls['destination_school_level_id'].setValue(item ? item.school_level_id : null);

    this.form.controls['destination_school_location_id'].markAsTouched();
    this.form.controls['destination_school_location_id'].setValue(item ? item.school_location_id : null);
  }

  onCancel(): void {
    this.router.navigate([`../`], {relativeTo: this.route});
  }

  onValidateParams(): boolean {
    if (
      this.form.controls['origin_academic_year'].value === this.form.controls['destination_academic_year'].value
      && this.form.controls['origin_school_level_id'].value === this.form.controls['destination_school_level_id'].value
      && this.form.controls['origin_school_location_id'].value === this.form.controls['destination_school_location_id'].value
    ) {
      return false;
    }

    return true;
  }

  onSubmitForm(): void {
    if (this.form.invalid) {
      return;
    }

    if (!this.onValidateParams()) {
      Swal.fire({
        title: 'Warning!',
        text: 'Cannot copy data to the same source!',
        icon: 'warning',
        confirmButtonColor: '#3085d6',
        confirmButtonText: 'OK',
        allowOutsideClick: false,
      });
      return;
    }

    Swal.fire({
      title: 'Are you sure?',
      text: 'Are you sure want to add this Test Criteria?',
      icon: 'warning',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonColor: '#cc8800',
      confirmButtonColor: '#3085d6',
      cancelButtonText: 'Cancel',
      confirmButtonText: 'OK',
      allowOutsideClick: false,
      reverseButtons: true,
    }).then(res => {
      if (res.isConfirmed) {
        this.onSave();
      }
    });

  }

  onSave(): void {
    if (this.subscriber.save) {
      this.subscriber.save.unsubscribe();
    }

    this.loading.save = true;
    this.subscriber.save =
      this
        .admissionService
        .criteriaAddFromExisting(this.form.value)
        .subscribe(res => {
          if (res.status) {
            this.toastr.success(code.success.data_saved, code.success.success);
            this.onCancel();
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.save = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.save = false;
          this.ref.detectChanges();
        });
  }
}
