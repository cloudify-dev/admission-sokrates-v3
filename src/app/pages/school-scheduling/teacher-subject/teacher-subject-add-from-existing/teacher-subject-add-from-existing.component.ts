import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {code} from '../../../../@core/data/code';
import {AcademicService} from '../../../../@core/api/academic.service';
import swal from 'sweetalert2';

@Component({
  selector: 'skr-teacher-subject-add-from-existing',
  templateUrl: './teacher-subject-add-from-existing.component.html',
  styleUrls: ['./teacher-subject-add-from-existing.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TeacherSubjectAddFromExistingComponent implements OnInit {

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
    private toastr: NbToastrService,
    private teacherSubjectService: AcademicService,
    private ref: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm() {
    this.form = new FormGroup({
      'from': new FormGroup({
        'academic_year': new FormControl(null, Validators.required),
        'period_ids': new FormControl([]),
        'school_level_id': new FormControl(null),
        'school_location_id': new FormControl(null),
        'pathway_id': new FormControl(null),
        'year_level_id': new FormControl(null),
        'class_id': new FormControl([]),
        'classes': new FormControl([]),
      }),
      'to': new FormGroup({
        'academic_year': new FormControl(null, Validators.required),
        'period_ids': new FormControl([]),
        'school_level_id': new FormControl(null),
        'school_location_id': new FormControl(null),
        'pathway_id': new FormControl(null),
        'year_level_id': new FormControl(null),
        'class_id': new FormControl([]),
        'classes': new FormControl([]),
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
    this.form.get(tag).get('class_id').setValue([]);
    this.getPeriodsByAcademicYear(tag);
  }

  onChangeSchoolLevelAndLocation(tag: string, item): void {
    this.form.get(tag).get('school_location_id').markAsTouched();
    this.form.get(tag).get('school_location_id').setValue(item ? item.school_location_id : null);

    this.form.get(tag).get('school_level_id').markAsTouched();
    this.form.get(tag).get('school_level_id').setValue(item ? item.school_level_id : null);

    this.form.get(tag).get('year_level_id').setValue(null);
    this.form.get(tag).get('pathway_id').setValue(null);
    this.form.get(tag).get('class_id').setValue([]);
  }

  onChangeYearLevel(tag: string, item): void {
    this.form.get(tag).get('year_level_id').markAsTouched();
    this.form.get(tag).get('year_level_id').setValue(item ? item.year_level_id : null);

    this.form.get(tag).get('pathway_id').markAsTouched();
    this.form.get(tag).get('pathway_id').setValue(item ? item.pathway_id : null);

    this.form.get(tag).get('class_id').setValue([]);
  }

  onChangeClass(tag: string, item): void {
    this.form.get(tag).get('class_id').markAsTouched();
    this.form.get(tag).get('classes').setValue(item ? item.classes : []);

    if (item) {

      const periodIds = this.form.get(tag).get('period_ids').value;
      const classIds = [];

      periodIds.forEach(periodId => {
        classIds.push(
          ...item
            .classes
            .filter(subject => +subject.period_id === +periodId)
            .map(subject => +subject.class_id));
      });

      this.form.get(tag).patchValue({
        class_id: classIds,
        classes: item.classes,
      });
    } else {
      this.form.get(tag).patchValue({
        class_id: [],
        classes: [],
      });
    }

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
      .teacherSubjectService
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

  onCancel(): void {
    this.router.navigate([`../`], {relativeTo: this.route});
  }

  onSubmit(): void {
    if (this.periods.to.items.filter(period => period.disabled === true && period.checked).length > 0) {
      swal.fire({
        title: 'Warning!',
        text: 'Can\'t copy to the same period!',
        icon: 'warning',
        confirmButtonColor: '#3085d6',
        confirmButtonText: 'OK',
      });
      return;
    }

    if (this.subscription.save) {
      this.subscription.save.unsubscribe();
    }

    this.loading.save = true;
    this.subscription.save =
      this
        .teacherSubjectService
        .teacherSubjectCreateExisting(this.form.value)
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
          this.loading.save = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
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
