import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {ExtracurricularService} from '../../../../@core/api/extracurricular.service';
import {code} from '../../../../@core/data/code';
import {AcademicService} from '../../../../@core/api/academic.service';

@Component({
  selector: 'skr-extracurricular-rule-add',
  templateUrl: './extracurricular-rule-add.component.html',
  styleUrls: ['./extracurricular-rule-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExtracurricularRuleAddComponent implements OnInit {

  form: FormGroup;
  error = null;
  active: boolean = false;

  schoolLocationChecked = false;
  schoolLevelChecked = false;
  allYearLevelChecked = false;

  dataSchoolLevel = {
    order_number: null,
    school_level_id: null,
    school_level_name: null,
    school_location_id: null,
    school_location_name: null,
    year_levels: [],
  };

  subscribers = {
    get_year_levels: null,
    save: null,
  };

  loading = {
    year_levels: false,
    save: false,
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private exculRuleService: ExtracurricularService,
    private academicService: AcademicService,
    private ref: ChangeDetectorRef,
  ) {
  }

  ngOnInit(): void {
    this.initForm();
  }

  initForm() {
    this.form = new FormGroup({
      'rule_description': new FormControl(null, Validators.required),
      'minimum_excul_selection': new FormControl(null, Validators.required),
      'maximum_excul_selection': new FormControl(null, Validators.required),
      'school_short_name': new FormControl(null, Validators.required),
      'school_location_id': new FormControl(null, Validators.required),
      'school_location_name': new FormControl(null, Validators.required),
      'school_level_id': new FormControl(null, Validators.required),
      'school_level_name': new FormControl(null),
      'year_levels': new FormControl([], Validators.required),
      'status': new FormControl(false),
    });
  }

  getYearLevelsFiltered(): void {
    if (this.subscribers.get_year_levels) {
      this.subscribers.get_year_levels.unsubscribe();
    }

    this.loading.year_levels = true;
    this.subscribers.get_year_levels = this.exculRuleService.extracurricularFilteredYearLevels({
      school_level_id: this.form.controls['school_level_id'].value,
      school_location_id: this.form.controls['school_location_id'].value,
    }).subscribe(res => {
      if (res.status) {
        const data: any = res.data.slice();

        const yearLevels = data.map(i => {
          return {
            year_level_id: +i.year_level_id,
            year_level_name: i.year_level_name,
            year_level_description: i.year_level_description,
            is_checked: false,
            is_disabled: i.is_disabled ? i.is_disabled : false,
          };
        });

        this.form.controls['year_levels'].setValue(yearLevels);
      } else {
        this.toastr.danger(res.message, code.error.error);
      }
      this.loading.year_levels = false;
      this.ref.detectChanges();
    }, err => {
      this.loading.year_levels = false;
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.ref.detectChanges();
    });
  }

  schoolLocationChanged(item): void {
    this.form.controls['school_location_id'].markAsTouched();
    this.form.controls['school_location_id'].setValue(item ? item.school_location_id : null);
    this.form.controls['school_location_name'].setValue(item ? item.school_location_name : null);
    this.form.controls['school_short_name'].setValue(item ? item.school_short_name : null);

    this.form.controls['school_level_id'].setValue(item ? item.school_level_id : null);
    this.form.controls['school_level_name'].setValue(item ? item.school_level_name : null);

    if (item) {
      this.getYearLevelsFiltered();
      return;
    }

    this.form.controls['year_levels'].setValue([]);
  }

  onCheckSchoolLevel(item) {
    this.schoolLevelChecked = item;
    this.allYearLevelChecked = false;
  }

  onValidateCheckAllYearLevel(): void {
    if (this.allYearLevelChecked) {
      this.form.value.year_levels.forEach(i => i.is_checked = true);
      return;
    }
    this.form.value.year_levels.forEach(i => i.is_checked = false);
  }

  onCheckAllYearLevel(): void {
    this.allYearLevelChecked = this.form.value.year_levels.length - 1 === this.form.value.year_levels.filter(i => i.is_checked).length;
  }

  onCheckStatusToggle() {
    if (this.active === false) {
      this.active = true;
    } else if (this.active === true) {
      this.active = false;
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      return;
    }

    if (this.subscribers.save) {
      this.subscribers.save.unsubscribe();
    }

    this.form.controls['year_levels'].setValue(this.form.controls['year_levels'].value.filter(i => i.is_checked === true));

    this.loading.save = true;
    this.subscribers.save = this.exculRuleService
      .extracurricularRuleCreate(
        this.form.value,
      ).subscribe(response => {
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
      });
  }

  onCancel(): void {
    this.router.navigate([`../`], {relativeTo: this.route});
  }
}
