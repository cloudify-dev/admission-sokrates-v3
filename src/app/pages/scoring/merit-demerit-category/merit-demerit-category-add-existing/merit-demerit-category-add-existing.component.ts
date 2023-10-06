import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {ScoringService} from '../../../../@core/api/scoring.service';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-merit-demerit-category-add-existing',
  templateUrl: './merit-demerit-category-add-existing.component.html',
  styleUrls: ['./merit-demerit-category-add-existing.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MeritDemeritCategoryAddExistingComponent implements OnInit {

  form: FormGroup;
  otherForm = {
    from: {
      period_id: null,
      angkatan: null,
    },
    to: {
      period_id: null,
      angkatan: null,
    },
  };

  meritDemerits = ['Merit', 'Demerit'];

  loading = {
    save: null,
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
  }

  ngOnInit() {
    this.form = new FormGroup({
      category_type: new FormControl(null, Validators.required),
      from: new FormGroup({
        academic_year: new FormControl(null, Validators.required),
        school_location_id: new FormControl(null, Validators.required),
      }),
      to: new FormGroup({
        academic_year: new FormControl(null, Validators.required),
        school_location_id: new FormControl(null, Validators.required),
      }),
    });
  }

  getFromForm() {
    return <FormGroup>this.form.controls['from'];
  }

  getToForm() {
    return <FormGroup>this.form.controls['to'];
  }

  onChangeFromAcademicYear(item) {
    (<FormGroup>this.form.controls['from']).controls['academic_year'].setValue(item ? item.academic_year : null);
    this.otherForm.from.period_id = item ? item.period_id : null;
    this.otherForm.from.angkatan = item ? item.angkatan : null;

    (<FormGroup>this.form.controls['from']).controls['school_location_id'].setValue(null);
  }

  onChangeFromSchoolAndLocation(item) {
    (<FormGroup>this.form.controls['from']).controls['school_location_id'].setValue(item ? item.school_location_id : null);
  }

  onChangeToAcademicYear(item) {
    (<FormGroup>this.form.controls['to']).controls['academic_year'].setValue(item ? item.academic_year : null);
    this.otherForm.to.period_id = item ? item.period_id : null;
    this.otherForm.to.angkatan = item ? item.angkatan : null;

    (<FormGroup>this.form.controls['to']).controls['school_location_id'].setValue(null);
  }

  onChangeToSchoolAndLocation(item) {
    (<FormGroup>this.form.controls['to']).controls['school_location_id'].setValue(item ? item.school_location_id : null);
  }

  onSubmit() {
    if (this.form.invalid) {
      return;
    }
    this.loading.save = true;
    this.ref.detectChanges();
    this.scoringService.meritDemeritCategoryAddExisting(this.form.value).subscribe(response => {
      if (response.status) {
        this.toastr.success('Add existing merit demerit data success', 'Success');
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
