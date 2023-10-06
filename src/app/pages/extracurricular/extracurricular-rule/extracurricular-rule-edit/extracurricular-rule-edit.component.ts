import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {ExtracurricularService} from '../../../../@core/api/extracurricular.service';
import {code} from '../../../../@core/data/code';
import {AcademicService} from '../../../../@core/api/academic.service';

@Component({
  selector: 'skr-extracurricular-rule-edit',
  templateUrl: './extracurricular-rule-edit.component.html',
  styleUrls: ['./extracurricular-rule-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExtracurricularRuleEditComponent implements OnInit {

  subscribers = {
    get_year_levels: null,
    detail: null,
    save: null,
  };

  loading = {
    detail: false,
    year_levels: false,
    save: false,
  };

  form: FormGroup;
  error = null;
  ruleId = null;
  ruleStatus = 'Active';
  rule = null;
  yearLevels = [];
  active: boolean = false;

  checkAllYearLevels = false;
  templateYearLevels = [];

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
    this.getQueryParams();
  }

  getQueryParams(): void {
    this.route.params
      .subscribe(params => {
        this.ruleId = +params.rule_id;
        this.getExculRule(this.ruleId);
      });
  }

  initForm() {
    this.form = new FormGroup({
      'rule_description': new FormControl(null, Validators.required),
      'minimum_excul_selection': new FormControl(null, Validators.required),
      'maximum_excul_selection': new FormControl(null, Validators.required),
      'school_location_id': new FormControl(null, Validators.required),
      'school_location_name': new FormControl(null, Validators.required),
      'school_short_name': new FormControl(null, Validators.required),
      'school_level_id': new FormControl(null, Validators.required),
      'school_level_name': new FormControl(null),
      'year_levels': new FormControl([]),
      'status': new FormControl(false, Validators.required),
    });
  }

  getExculRule(id: number): void {
    this.loading.detail = true;

    if (this.subscribers.detail) {
      this.subscribers.detail.unsubscribe();
    }

    this.subscribers.detail = this.exculRuleService
      .extracurricularRuleDetail(id)
      .subscribe(response => {
        if (response.status) {
          this.rule = response.data;
          if (this.rule.status === true) {
            this.active = true;
          }
          this.getYearLevelsFiltered();
        } else {
          this.error = response.message;
          this.toastr.danger(response.message);
        }
        this.loading.detail = false;
        this.ref.detectChanges();
      }, error => {
        this.loading.detail = false;
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      });
  }

  getYearLevelsFiltered(): void {
    if (this.subscribers.get_year_levels) {
      this.subscribers.get_year_levels.unsubscribe();
    }

    this.loading.year_levels = true;
    this.subscribers.get_year_levels = this.exculRuleService.extracurricularFilteredYearLevels({
        school_level_id: +this.rule.school_level_id,
        school_location_id: +this.rule.school_location_id,
      })
      .subscribe(res => {
        if (res.status) {
          const data: any = res.data.slice();

          const yearLevelIds = this.rule.year_levels;
          this.yearLevels = data.map(i => {
            return {
              year_level_id: +i.year_level_id,
              year_level_name: i.year_level_name,
              year_level_description: i.year_level_description,
              is_checked: false,
              is_disabled: false,
            };
          });

          for (const yearLevelId of yearLevelIds) {
            const index = this.yearLevels.findIndex(j => +j.year_level_id === +yearLevelId.year_level_id);
            if (index !== -1) {
              this.yearLevels[index].is_checked = true;
            }
          }
          this.templateYearLevels = this.yearLevels.filter(i => i.is_checked === true);
          this.patchValue();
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

  onCheckStatusToggle() {
    if (this.active === false) {
      this.active = true;
    } else if (this.active === true) {
      this.active = false;
    }
  }

  onCheckAllYearLevel(): void {
    this.checkAllYearLevels = this.form.value.year_levels.length === this.form.value.year_levels.filter(i => i.is_checked).length;
  }

  onValidateCheckAllYearLevel(): void {
    if (this.checkAllYearLevels) {
      this.form.value.year_levels.forEach(i => i.is_checked = true);
      return;
    }
    this.form.value.year_levels.forEach(i => i.is_checked = false);
  }

  patchValue(): void {
    this.form.patchValue({
      'rule_description': this.rule.rule_description,
      'minimum_excul_selection': this.rule.minimum_excul_selection,
      'maximum_excul_selection': this.rule.maximum_excul_selection,
      'school_location_id': this.rule.school_location_id,
      'school_short_name': this.rule.school_short_name,
      'school_level_id': this.rule.school_level_id,
      'school_level_name': this.rule.school_level_name,
      'school_location_name': this.rule.school_location_name,
      'status': this.rule.status,
      'year_levels': this.yearLevels,
    });
    this.onCheckAllYearLevel();
  }

  onCheckStatus() {
    return this.form.value.status === true;
  }

  onSubmit(): void {
    if (this.form.invalid) {
      return;
    }

    if (this.subscribers.save) {
      this.subscribers.save.unsubscribe();
    }

    this.loading.save = true;
    this.subscribers.save = this.exculRuleService
      .extracurricularRuleUpdate(
        this.ruleId,
        {
          rule_description: this.form.controls['rule_description'].value,
          minimum_excul_selection: this.form.controls['minimum_excul_selection'].value,
          maximum_excul_selection: this.form.controls['maximum_excul_selection'].value,
          status: this.form.controls['status'].value,
          school_level_id: this.form.controls['school_level_id'].value,
          school_location_id: this.form.controls['school_location_id'].value,
          year_levels: this.form.controls['year_levels'].value.filter(i => i.is_checked === true),
        })
      .subscribe(response => {
        if (response.status) {
          this.toastr.success(code.success.data_updated, code.success.success);
          this.onCancel();
        } else {
          this.error = response.message;
          this.toastr.danger(response.message);
        }
        this.loading.save = false;
        this.ref.detectChanges();
      }, error => {
        this.loading.save = false;
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      });
  }

  onCancel(): void {
    this.router.navigate([`../../`], {relativeTo: this.route});
  }
}
