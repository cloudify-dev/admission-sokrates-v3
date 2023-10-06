import {AuthService} from '../../../../@core/api/auth.service';
import {ReportCardService} from '../../../../@core/api/report-card.service';
import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {AcademicService} from '../../../../@core/api/academic.service';
import {code} from '../../../../@core/data/code';
import {PERMISSION_REPORT_ADDITIONAL_CATEGORY_ADD} from '../../../../@core/data/permissions';

@Component({
  selector: 'skr-report-additional-category-add',
  templateUrl: './report-additional-category-add.component.html',
  styleUrls: ['./report-additional-category-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReportAdditionalCategoryAddComponent implements OnInit {

  form: FormGroup;
  otherForm = {
    angkatan: null,
  };

  subscription = {
    yearLevel: null,
    save: null,
  };

  allRolesChecked = false;
  selectedYearLevels = [];
  yearLevels = [];
  checkedAll = false;
  checked = {
    checkbox: {},
  };

  loading = {
    loadData: false,
    save: false,
  };

  message = {
    error: null,
  };

  permission = {
    add: PERMISSION_REPORT_ADDITIONAL_CATEGORY_ADD,
  };

  constructor(
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private route: ActivatedRoute,
    private router: Router,
    private academicService: AcademicService,
    private reportCardService: ReportCardService,
    public authService: AuthService,
  ) {
    this.form = new FormGroup({
      academic_year: new FormControl(null, Validators.required),
      period_id: new FormControl(null, Validators.required),
      school_location_id: new FormControl(null, Validators.required),
      school_level_id: new FormControl(null, Validators.required),
      year_levels: new FormArray([], Validators.required),
      category_name: new FormControl(null, Validators.required),
      is_term: new FormControl(false, Validators.required),
      all_student: new FormControl(false, Validators.required),
    });
  }
  ngOnInit() {

  }

  getYearLevels() {
    this.loading.loadData = true;
    if (this.subscription.yearLevel) {
      this.subscription.yearLevel.unsubscribe();
    }
    this.subscription.yearLevel = this.academicService.getFilteredYearLevels({
      academic_year: this.form.controls['academic_year'].value,
      period_id: this.form.controls['period_id'].value,
      angkatan: this.otherForm.angkatan,
      school_level_id: this.form.controls['school_level_id'].value,
      school_location_id: this.form.controls['school_location_id'].value,
      is_multiple_period: false,
      group_by_pathway: false,
    })
      .subscribe(response => {

        if (response.status) {
          this.yearLevels.push(...response.data);
          this.yearLevels.forEach(i => {
            i.checked = false;
          });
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


  onChangeAcademicYear(item) {
    this.form.controls['academic_year'].setValue(item ? item.academic_year : null);
    this.form.controls['period_id'].setValue(item ? item.period_id : null);
    this.otherForm.angkatan = (item ? item.angkatan : null);

    this.form.controls['school_location_id'].setValue(null);
    this.form.controls['school_level_id'].setValue(null);
    this.yearLevels = [];
  }

  onChangeSchoolAndLocation(item) {
    this.form.controls['school_level_id'].setValue(item ? item.school_level_id : null);
    this.form.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.yearLevels = [];
    this.getYearLevels();
  }

  getYearLevelsForm(): FormArray {
    return this.form.controls['year_levels'] as FormArray;
  }

  onCheckedYears(item, index): void {
    this.getYearLevelsForm().clear();
    this.yearLevels[index].checked = item;
    this.yearLevels.forEach(i => {
      if (i.checked) {
        this.getYearLevelsForm().push(new FormControl(i.year_level_id));
      }
    });
  }

  onCheckedAllYears(item) {
    this.getYearLevelsForm().clear();
    this.yearLevels.forEach(i => i.checked = item);
    this.yearLevels.forEach(i => {
      if (i.checked) {
        this.getYearLevelsForm().push(new FormControl(i.year_level_id));
      }
    });
  }

  isCheckedAll(): boolean {
    return this.yearLevels.length === this.yearLevels.filter(i => i.checked === true).length;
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
      this
        .reportCardService
        .reportAdditionalCategorySave(this.form.value)
        .subscribe(response => {
          if (response.status) {
            this.toastr.success('Add Report Additional Category Data Success', 'Success');
            this.router.navigate(['../'], {relativeTo: this.route});
          } else {
            this.message.error = response.message;
            this.toastr.danger(response.message);
          }
          this.loading.save = false;
          this.ref.detectChanges();
        }, error => {
          this.message.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.save = false;
          this.ref.detectChanges();
        });
  }

}
