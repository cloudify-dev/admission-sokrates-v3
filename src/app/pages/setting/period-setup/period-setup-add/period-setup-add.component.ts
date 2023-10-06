import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {code} from '../../../../@core/data/code';
import {AcademicService} from '../../../../@core/api/academic.service';
import {NbToastrService} from '@nebular/theme';
import {SettingService} from '../../../../@core/api/setting.service';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'skr-period-setup-add',
  templateUrl: './period-setup-add.component.html',
  styleUrls: ['./period-setup-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PeriodSetupAddComponent implements OnInit {

  subscription = {
    save: null,
    year_level: null,
  };

  loading = {
    save: false,
    year_level: false,
  };

  form: FormGroup;
  addData = [];
  checkedAll = false;
  checked = {
    checkbox: {},
  };
  yearLevels = [];

  getYearLevelForm = [];
  rowArray: Map<number, number> = new Map();
  yearLevelsData = [];

  mapConverted = [];

  constructor(
    private ref: ChangeDetectorRef,
    private academicService: AcademicService,
    private toaster: NbToastrService,
    private cd: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private settingService: SettingService,
  ) { }

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.form = new FormGroup({
      academic_year: new FormControl(null, Validators.required),
      period_id: new FormControl(null, Validators.required),
      school_level_id: new FormControl(null, Validators.required),
      school_location_id: new FormControl(null, Validators.required),
      period_setup_id: new FormControl(null, Validators.required),
      date_start: new FormControl(null, Validators.required),
      date_end: new FormControl(null, Validators.required),
      start_time: new FormControl(null, Validators.required),
      end_time: new FormControl(null, Validators.required),
    });
  }

  onChangeAcademicYear(item): void {
    this.form.controls['academic_year'].setValue(item ? item.academic_year : null);
    this.form.controls['period_id'].setValue(item ? item.period_id : null);

    this.form.controls['school_level_id'].setValue(null);
    this.form.controls['school_location_id'].setValue(null);
  }

  onChangePeriodSetup(item): void {
    this.form.controls['period_setup_id'].setValue(item ? item.period_setup_id : null);
  }

  onChangeSchoolLevel(item): void {
    this.form.controls['school_level_id'].setValue(item ? item.school_level_id : null);
    this.form.controls['school_location_id'].setValue(item ? item.school_location_id : null);
    this.yearLevels = [];
    this.rowArray = new Map();
    this.getYearLevels();
  }

  onChangeStartDate(item): void {
    this.form.controls['date_start'].setValue(item ? new Date(item) : null);
  }

  onChangeEndDate(item): void {
    this.form.controls['date_end'].setValue(item ? new Date(item) : null);
  }

  onChangeStartTime(item): void {
    this.form.controls['start_time'].setValue(item ? new Date(item.time) : null);
  }

  onChangeEndTime(item): void {
    this.form.controls['end_time'].setValue(item ? new Date(item.time) : null);
  }

  onCheckedAllYears(item) {
    if (item === false) {
      this.checkedAll = false;
      this.yearLevels.forEach((k, i) => this.checked.checkbox[i] = false);
      this.getYearLevelForm = [];
      this.rowArray = new Map();
      return;
    }
    if (item === true) {
      this.checkedAll = true;
      this.yearLevels.forEach((k, i) => this.checked.checkbox[i] = true);
      for (const a of this.yearLevels) {
        this.getYearLevelForm.push(a.year_level_id);
      }
    }
  }

  onCheckedYears(item, yearLevels, index, event) {
    if (event === true) {
      this.rowArray.set(item, item);
    } else {
      this.rowArray.delete(item);
    }
    this.mapConverted = Array.from(this.rowArray.values());
    this.checkedAll = this.mapConverted.length === this.yearLevels.length;
  }

  getYearLevels() {
    this.yearLevels = [];
    if (this.subscription.year_level) {
      this.subscription.year_level.unsubscribe();
    }

    this.loading.year_level = true;
    this.subscription.year_level =
      this
        .academicService
        .getFilteredYearLevels({
          academic_year: this.form.value.academic_year_id,
          period_id: this.form.value.period_id,
          school_level_id: this.form.value.school_level_id,
          school_location_id: this.form.value.school_location_id,
        })
        .subscribe(response => {
          if (response.status) {
            this.yearLevels.push(...response.data);
          } else {
            this.toaster.danger(response.message);
          }
          this.loading.year_level = false;
          this.ref.detectChanges();
        }, error => {
          this.loading.year_level = false;
          this.toaster.danger(code.error.internal_server_error);
          this.ref.detectChanges();
        });

  }

  insertBody(): void {
    this.mapConverted = Array.from(this.rowArray.values());
    if (this.checkedAll === false) {
      this.yearLevelsData = this.mapConverted;
    } else if (this.getYearLevelForm.length === 0) {
      this.yearLevelsData = this.mapConverted;
    } else {
      this.yearLevelsData = this.getYearLevelForm;
    }

    if (this.subscription.save) {
      this.subscription.save.unsubscribe();
    }

    this.loading.save = true;
    this.subscription.save =
      this
        .settingService
        .periodSetupAdd({
          ...this.form.value,
          year_level_ids: this.yearLevelsData,
        })
        .subscribe((addRes) => {
          if (addRes.status) {
            this.addData = addRes.data;
            this.toaster.success(code.success.data_saved, code.success.success);
            this.router.navigate(['../'], {relativeTo: this.route});
          } else {
            this.toaster.danger(addRes.message, code.error.error);
          }
          this.loading.save = false;
          this.cd.detectChanges();
        }, () => {
          this.toaster.danger(code.error.internal_server_error, code.error.error);
          this.loading.save = false;
          this.cd.detectChanges();
        });

  }

}
