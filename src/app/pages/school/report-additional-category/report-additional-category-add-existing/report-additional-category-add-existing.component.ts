import {AuthService} from '../../../../@core/api/auth.service';
import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {ReportCardService} from '../../../../@core/api/report-card.service';
import {code} from '../../../../@core/data/code';
import {PERMISSION_REPORT_ADDITIONAL_CATEGORY_ADD} from '../../../../@core/data/permissions';
import {AcademicService} from '../../../../@core/api/academic.service';

@Component({
  selector: 'skr-report-additional-category-add-existing',
  templateUrl: './report-additional-category-add-existing.component.html',
  styleUrls: ['./report-additional-category-add-existing.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReportAdditionalCategoryAddExistingComponent implements OnInit {

  subscription = {
    save: null,
    periods: null,
  };

  form: FormGroup;
  otherForm = {
    from: {
      angkatan: null,
    },
    to: {
      angkatan: null,
    },
  };
  loading = {
    save: false,
    periods: {
      from: false,
      to: false,
    },
  };
  periods = {
    from: {
      items: [],
      checked: [],
      period_ids: [],
    },

    to: {
      items: [],
      checked: [],
      period_ids: [],
    },
  };

  constructor(
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private route: ActivatedRoute,
    private router: Router,
    private reportCardService: ReportCardService,
    public authService: AuthService,
    private academicService: AcademicService,
  ) { }

  message = {
    error: null,
  };

  permission = {
    add: PERMISSION_REPORT_ADDITIONAL_CATEGORY_ADD,
  };

  ngOnInit() {
    this.form = new FormGroup({
      from: new FormGroup({
        academic_year: new FormControl(null, Validators.required),
        period_ids: new FormControl([], Validators.required),
        school_location_id: new FormControl(null, Validators.required),
        school_level_id: new FormControl(null, Validators.required),
        year_level_id: new FormControl(null, Validators.required),
        pathway_id: new FormControl(null, Validators.required),
        report_additional_category_id: new FormControl(null, Validators.required),
      }),
      to: new FormGroup({
        academic_year: new FormControl(null, Validators.required),
        period_ids: new FormControl([], Validators.required),
        school_location_id: new FormControl(null, Validators.required),
        school_level_id: new FormControl(null, Validators.required),
        year_level_id: new FormControl(null),
        pathway_id: new FormControl(null),
      }),
    });
  }

  onChangeAcademicYear(tag: string, item): void {
    this.form.get(tag).get('academic_year').markAsTouched();
    this.form.get(tag).get('academic_year').setValue(item ? item.academic_year : null);

    this.form.get(tag).get('school_location_id').setValue(null);
    this.form.get(tag).get('school_level_id').setValue(null);
    this.form.get(tag).get('year_level_id').setValue(null);
    this.form.get(tag).get('pathway_id').setValue(null);

    this.getPeriodsByAcademicYear(tag);

    if (tag === 'from') {
      this.form.get(tag).get('report_additional_category_id').setValue(null);
    }
  }

  onChangeSchoolLevelAndLocation(tag: string, item): void {
    this.form.get(tag).get('school_location_id').markAsTouched();
    this.form.get(tag).get('school_location_id').setValue(item ? item.school_location_id : null);

    this.form.get(tag).get('school_level_id').markAsTouched();
    this.form.get(tag).get('school_level_id').setValue(item ? item.school_level_id : null);

    this.form.get(tag).get('year_level_id').setValue(null);
    this.form.get(tag).get('pathway_id').setValue(null);

    if (tag === 'from') {
      this.form.get(tag).get('report_additional_category_id').setValue(null);
    }
  }

  onChangeYearLevel(tag: string, item): void {
    this.form.get(tag).get('year_level_id').markAsTouched();
    this.form.get(tag).get('year_level_id').setValue(item ? item.year_level_id : null);

    this.form.get(tag).get('pathway_id').markAsTouched();
    this.form.get(tag).get('pathway_id').setValue(item ? item.pathway_id : null);

    if (tag === 'from') {
      this.form.get(tag).get('report_additional_category_id').setValue(null);
    }
  }

  onChangeFromReportAdditionalCategory(item) {
    this.getFromForm().controls['report_additional_category_id'].setValue(item ? item.report_additional_category_id : null);
  }

  getFromForm(): FormGroup {
    return this.form.get('from') as FormGroup;
  }

  getToForm(): FormGroup {
    return this.form.get('to') as FormGroup;
  }

  getPeriodsByAcademicYear(tag: string): void {
    this.periods[tag].items = [];
    this.periods[tag].checked = [];
    this.periods[tag].period_ids = [];

    if (!this.form.value[tag].academic_year) {
      return;
    }

    if (this.subscription.periods) {
      this.subscription.periods.unsubscribe();
    }

    this.loading.periods[tag] = true;
    this
      .academicService
      .getPeriodByAcademicYear({
        academic_year: this.form.value[tag].academic_year,
      })
      .subscribe(res => {
        if (res.status) {
          this.periods[tag].items = res.data;
          if (Array.isArray(this.periods[tag].items)) {
            this.periods[tag].items.forEach(period => {
              period.checked = false;
              period.disabled = false;
            });
          }
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.periods[tag] = false;
        this.ref.detectChanges();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.periods[tag] = false;
        this.ref.detectChanges();
      });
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
    this.subscription.save = this.reportCardService.reportAdditionalCategoryAddExisting(this.form.value).subscribe(response => {
      if (response.status) {
        this.toastr.success('Add Existing Report Additional Category Data Success', 'Success');
        this.onCancel();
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

  onCheckPeriod(tag: string, item: boolean, index: number = -1): void {
    if (index === -1) {
      this.periods[tag].items.forEach(period => {
        period.checked = item;
      });
      this.periods[tag].checked = this.periods[tag].items.filter(period => period.checked === true);
      this.periods[tag].period_ids = this.periods[tag].checked.map(period => period.period_id);

      this.form.get(tag).get('period_ids').setValue([...new Set(this.periods[tag].period_ids)]);

      return;
    }
    this.periods[tag].items[index].checked = item;
    this.periods[tag].checked = this.periods[tag].items.filter(period => period.checked === true);
    this.periods[tag].period_ids = this.periods[tag].checked.map(period => period.period_id);

    this.form.get(tag).get('period_ids').setValue([...new Set(this.periods[tag].period_ids)]);

  }

  validateDisablePeriod(item: boolean, index: number = -1): void {
    const fromAcademicYear = this.form.get('from').get('academic_year').value;
    const toAcademicYear = this.form.get('to').get('academic_year').value;

    if (fromAcademicYear === toAcademicYear) {
      if (index === -1) {
        this.periods.to.items.forEach(period => {
          period.disabled = item;
        });
      } else {
        this.periods.to.items[index].disabled = item;
      }
    }

  }

  validateCheckAllPeriod(tag: string): boolean {
    return this.periods[tag].items.length === this.periods[tag].checked.length;
  }
  onCancel(): void {
    this.router.navigate(['../'], {relativeTo: this.route});
  }
}
