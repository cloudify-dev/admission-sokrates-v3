import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {AcademicService} from '../../../../@core/api/academic.service';
import {ReportCardService} from '../../../../@core/api/report-card.service';
import {code} from '../../../../@core/data/code';
import {PERMISSION_REPORT_ADDITIONAL_CATEGORY_EDIT} from '../../../../@core/data/permissions';
import {AuthService} from '../../../../@core/api/auth.service';

@Component({
  selector: 'skr-report-additional-category-edit',
  templateUrl: './report-additional-category-edit.component.html',
  styleUrls: ['./report-additional-category-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReportAdditionalCategoryEditComponent implements OnInit {

  form: FormGroup;
  otherForm = {
    angkatan: null,
  };
  reportAdditionalCategoryId = null;
  datas = null;

  subscription = {
    yearLevel: null,
    loadData: null,
    save: null,
  };

  selectedYearLevels = [];
  yearLevels = [];
  checkedAll = false;
  checked = {
    checkbox: {},
  };

  years = {
    init: [],
    create: [],
    delete: [],
  };

  loading = {
    loadData: false,
    save: false,
  };

  message = {
    error: null,
  };

  permission = {
    edit: PERMISSION_REPORT_ADDITIONAL_CATEGORY_EDIT,
  };

  constructor(
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private route: ActivatedRoute,
    private router: Router,
    private academicService: AcademicService,
    public authService: AuthService,
    private reportCardService: ReportCardService,
  ) {
    this.form = new FormGroup({
      academic_year: new FormControl({value: null, disabled: true}),
      period_id: new FormControl(null),
      school_location_id: new FormControl(null),
      school_location_name: new FormControl({value: null, disabled: true}),
      school_level_id: new FormControl(null),
      category_name: new FormControl(null, Validators.required),
      is_term: new FormControl(false, Validators.required),
      all_student: new FormControl(false, Validators.required),
    });
  }
  ngOnInit() {
    this.route.params
      .subscribe(params => {
        this.reportAdditionalCategoryId = +params.id;
        this.getReportAdditionalCategory();
      });
  }

  getReportAdditionalCategory() {
    this.loading.loadData = true;

    if (this.subscription.loadData) {
      this.subscription.loadData.unsubscribe();
    }
    this.subscription.loadData = this.reportCardService.reportAdditionalCategoryDetail(this.reportAdditionalCategoryId)
      .subscribe(async response => {

        if (response.status) {
          this.datas = response.data;
          this.form.patchValue({
            academic_year: this.datas.academic_year,
            school_location_id: this.datas.school_location_id,
            school_location_name: this.datas.school_location_name,
            school_level_id: this.datas.school_level_id,
            period_id: this.datas.period_id,
            category_name: this.datas.category_name,
            is_term: this.datas.is_term,
            all_student: this.datas.all_student,
          });

          if (this.form.controls['school_level_id'].value) {
            await this.getYearLevels();
            this.years.init = this.datas.year_levels;
            this.yearLevels.forEach(i => {
              const index = this.years.init.findIndex(j => +j === +i.year_level_id);
              i.checked = index !== -1;
            });

            this.checkedAll = this.yearLevels.length === this.yearLevels.filter(i => i.checked).length;
          }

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


  getYearLevels(): Promise<any> {
    this.loading.loadData = true;
    return new Promise((resolve) => {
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
            this.yearLevels.push(...response.data.map(i => {
              return {
                ...i,
                checked: false,
              };
            }));
            resolve(this.yearLevels);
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
    });
  }


  onCheckedYears(item, index): void {
    this.yearLevels[index].checked = item;
    this.checkedAll = this.yearLevels.length === this.yearLevels.filter(i => i.checked).length;
    this.ref.detectChanges();
  }

  onCheckedAllYears(item: any): void {
    this.yearLevels.forEach(i => i.checked = item);
    this.checkedAll = this.yearLevels.length === this.yearLevels.filter(i => i.checked).length;
    this.ref.detectChanges();
  }

  emptyYearlevels(): boolean {
    return this.yearLevels.filter(i => i.checked).length === 0;
  }

  processYearLevels(): void {
    const checked = this.yearLevels.filter(i => i.checked);
    const unchecked = this.yearLevels.filter(i => !i.checked);
    checked.forEach(i => {
      const index = this.years.init.findIndex(j => +j === +i.year_level_id);
      if (index === -1) {
        this.years.create.push(i.year_level_id);
      }
    });
    unchecked.forEach(i => {
      const index = this.years.init.findIndex(j => +j === +i.year_level_id);
      if (index !== -1) {
        this.years.delete.push(i.year_level_id);
      }
    });
  }

  onSubmit() {

    this.processYearLevels();
    if (this.form.invalid) {
      return;
    }
    this.loading.save = true;
    this.ref.detectChanges();
    if (this.subscription.save) {
      this.subscription.save.unsubscribe();
    }
    this.subscription.save = this.reportCardService.reportAdditionalCategoryUpdate(this.reportAdditionalCategoryId, {
      academic_year: this.form.controls['academic_year'].value,
      ...this.form.value,
      added_years: this.years.create,
      deleted_years: this.years.delete,
    })
      .subscribe(
        (response: any) => {
          if (response.status) {
            this.toastr.success('Edit Report Additional Category Data Success', 'Success');
            this.router.navigate([`../../`], {relativeTo: this.route});
          } else {
            this.toastr.danger(response.message, code.error.error);
          }
          this.loading.save = false;
          this.ref.detectChanges();
        }, err => {
          this.message.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.save = false;
          this.ref.detectChanges();
        });

  }

}
