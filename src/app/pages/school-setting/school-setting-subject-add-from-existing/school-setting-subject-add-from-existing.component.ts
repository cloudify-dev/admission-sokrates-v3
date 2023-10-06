import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {AcademicService} from '../../../@core/api/academic.service';
import {code} from '../../../@core/data/code';

@Component({
  selector: 'skr-school-setting-subject-add-from-existing',
  templateUrl: './school-setting-subject-add-from-existing.component.html',
  styleUrls: ['./school-setting-subject-add-from-existing.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchoolSettingSubjectAddFromExistingComponent implements OnInit {

  form: FormGroup;

  loading = {
    periods: {
      from: false,
      to: false,
    },
    save: false,
  };

  subscription = {
    periods: null,
    save: null,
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
    private router: Router,
    private route: ActivatedRoute,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private academicService: AcademicService,
  ) { }

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.form = new FormGroup({
      from: new FormGroup({
        academic_year: new FormControl(null, Validators.required),
        period_ids: new FormControl([], Validators.required),
        school_level_id: new FormControl(null),
        school_location_id: new FormControl(null),
        year_level_id: new FormControl(null),
        pathway_id: new FormControl(null),
      }),
      to: new FormGroup({
        academic_year: new FormControl(null, Validators.required),
        period_ids: new FormControl([], Validators.required),
        school_level_id: new FormControl(null),
        school_location_id: new FormControl(null),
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
  }

  onChangeSchoolLevelAndLocation(tag: string, item): void {
    this.form.get(tag).get('school_location_id').markAsTouched();
    this.form.get(tag).get('school_location_id').setValue(item ? item.school_location_id : null);

    this.form.get(tag).get('school_level_id').markAsTouched();
    this.form.get(tag).get('school_level_id').setValue(item ? item.school_level_id : null);

    this.form.get(tag).get('year_level_id').setValue(null);
    this.form.get(tag).get('pathway_id').setValue(null);
  }

  onChangeYearLevel(tag: string, item): void {
    this.form.get(tag).get('year_level_id').markAsTouched();
    this.form.get(tag).get('year_level_id').setValue(item ? item.year_level_id : null);

    this.form.get(tag).get('pathway_id').markAsTouched();
    this.form.get(tag).get('pathway_id').setValue(item ? item.pathway_id : null);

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

    if (this.subscription.save) {
      this.subscription.save.unsubscribe();
    }
    this.loading.save = true;
    this.subscription.save =
      this
        .academicService
        .schoolSettingSubjectAddFromExisting(this.form.value)
        .subscribe(response => {
          if (response.status) {
            this.toastr.success(code.success.data_saved, code.success.success);
            this.onCancel();
          } else {
            this.toastr.danger(response.message, code.error.error);
          }
          this.loading.save = false;
          this.ref.detectChanges();
        }, error => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.save = false;
          this.ref.detectChanges();
        });
  }

  onCancel() {
    this.router.navigate(['../list/subject'], {relativeTo: this.route});
  }

  onCheckPeriod(tag: string, item: boolean, index: number = -1): void {
    if (index === -1) {
      this.periods[tag].items.forEach(period => {
        period.checked = item;
      });
      this.periods[tag].checked = this.periods[tag].items.filter(period => period.checked === true);
      this.periods[tag].period_ids = this.periods[tag].checked.map(period => period.period_id);

      this.form.get('from').get('period_ids').setValue([...new Set(this.periods.from.period_ids)]);
      this.form.get('to').get('period_ids').setValue([...new Set(this.periods.to.period_ids)]);

      return;
    }
    this.periods[tag].items[index].checked = item;
    this.periods[tag].checked = this.periods[tag].items.filter(period => period.checked === true);
    this.periods[tag].period_ids = this.periods[tag].checked.map(period => period.period_id);


    this.form.get('from').get('period_ids').setValue([...new Set(this.periods.from.period_ids)]);
    this.form.get('to').get('period_ids').setValue([...new Set(this.periods.to.period_ids)]);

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
}
