import {AuthService} from '../../../../@core/api/auth.service';
import {PERMISSION_REPORT_ADDITIONAL_DATA_VIEW} from '../../../../@core/data/permissions';
import {ReportCardService} from '../../../../@core/api/report-card.service';
import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, TemplateRef, ViewChild} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';
import * as moment from 'moment';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'skr-report-additional-data-list',
  templateUrl: './report-additional-data-list.component.html',
  styleUrls: ['./report-additional-data-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReportAdditionalDataListComponent implements OnInit {

  @ViewChild('modalGenerate') modalGenerate;

  form: FormGroup;
  form2: FormGroup;

  items = {
    rows: [],
    columns: [],
    report_additional_data: [],
    items: [],
  };

  date = new Date();

  subscription = {
    table: null,
    save: null,
  };

  categoryName = null;

  reportAdditionalDetails = [];
  type = ['Term', 'Period'];

  loading = {
    save: false,
    table: false,
  };

  message = {
    error: null,
  };

  permission = {
    view: PERMISSION_REPORT_ADDITIONAL_DATA_VIEW,
  };

  show = false;
  modalRef;

  constructor(
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private reportCardService: ReportCardService,
    public authService: AuthService,
    private modal: NgbModal,
  ) {
  }

  ngOnInit() {
    this.initForm();
  }

  initForm(): void {
    this.form = new FormGroup({
      academic_year: new FormControl(null),
      period_id: new FormControl(null),
      school_level_id: new FormControl(null),
      school_location_id: new FormControl(null),
      year_level_id: new FormControl(null),
      class_id: new FormControl(null),
      report_additional_category_id: new FormControl(null),
      all_student: new FormControl(false),
      is_term: new FormControl(false),
      type: new FormControl(null),
      report_additional_data: new FormArray([]),
    });
    this.form2 = new FormGroup({
      report_additional_detail_id: new FormControl(null),
      type: new FormControl(null, Validators.required),
      value: new FormControl(null, Validators.required),
    });
  }

  onChangeAcademicYear(item) {
    this.form.controls['academic_year'].setValue(item ? item.academic_year : null);
    this.form.controls['period_id'].setValue(item ? item.period_id : null);

    this.form.controls['school_level_id'].setValue(null);
    this.form.controls['school_location_id'].setValue(null);
    this.form.controls['report_additional_category_id'].setValue(null);
    this.form.controls['type'].setValue(null);
    this.form.controls['year_level_id'].setValue(null);
    this.form.controls['class_id'].setValue(null);
  }

  onChangeSchoolLevelAndLocation(item) {
    this.form.controls['school_level_id'].setValue(item ? item.school_level_id : null);
    this.form.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.form.controls['report_additional_category_id'].setValue(null);
    this.form.controls['type'].setValue(null);
    this.form.controls['year_level_id'].setValue(null);
    this.form.controls['class_id'].setValue(null);
  }

  onChangeReportAdditionalCategory(item) {
    this.form.controls['report_additional_category_id'].setValue(item ? item.report_additional_category_id : null);
    this.form.controls['is_term'].setValue(item?.is_term === 'Term' || false);
    this.form.controls['all_student'].setValue(item?.all_student === 'Yes' || false);
    this.categoryName = (item ? item.category_name : null);

    this.form.controls['type'].setValue(null);
    this.form.controls['year_level_id'].setValue(null);
    this.form.controls['class_id'].setValue(null);

    if (item) {
      if (item.is_term === 'Period' && item.all_student === 'No') {
        this.getReportAdditionalDetail();
      }
    }
  }

  onChangeTerm(item): void {
    this.form.controls['type'].setValue(item || null);

    this.form.controls['year_level_id'].setValue(null);
    this.form.controls['class_id'].setValue(null);

    if (item) {
      const allStudent = this.form.controls['all_student'].value;
      if (!allStudent) {
        this.getReportAdditionalDetail();
      }
    }
  }

  onChangeYearLevel(item): void {
    this.form.controls['year_level_id'].setValue(item ? item.year_level_id : null);

    this.form.controls['class_id'].setValue(null);
  }

  onChangeClass(item): void {
    this.form.controls['class_id'].setValue(item ? item.class_id : null);

    if (item) {
      this.getReportAdditionalDetail();
    }
  }

  showTable(): boolean {
    const isTerm = this.form.controls['is_term'].value;
    const allStudent = this.form.controls['all_student'].value;

    const reportAdditionalCategoryId = this.form.controls['report_additional_category_id'].value;
    const type = this.form.controls['type'].value;
    const yearLevelId = this.form.controls['year_level_id'].value;
    const classId = this.form.controls['class_id'].value;

    if (isTerm && allStudent) {
      return (reportAdditionalCategoryId !== null && type !== null && yearLevelId !== null && classId !== null);
    } else if (allStudent) {
      return (reportAdditionalCategoryId !== null && yearLevelId !== null && classId !== null);
    } else if (isTerm) {
      return (reportAdditionalCategoryId !== null && type !== null);
    }

    return reportAdditionalCategoryId !== null;

  }

  disableYearLevel(): boolean {
    const isTerm = this.form.controls['is_term'].value;
    const type = this.form.controls['type'].value;
    const reportAdditionalCategoryId = this.form.controls['report_additional_category_id'].value;

    // check type
    if (isTerm) {
      return !type;
    }

    // report additional category id
    return !reportAdditionalCategoryId;
  }

  matchAllStudent(source, destination): boolean {
    return +source.class_member_id === +destination.class_member_id && +source.report_additional_detail_id === +destination.report_additional_detail_id;
  }

  matchMapping(source, destination): boolean {
    return +source.academic_calendar_id === +destination.academic_calendar_id && +source.report_additional_detail_id === +destination.report_additional_detail_id;
  }

  generateReportAdditionalData(): void {
    this.message.error = null;
    const rows = this.items.rows;
    const columns = this.items.columns;
    if (columns.length === 0) {
      this.message.error = 'Report Additional Detail not found!';
      return;
    }
    const allStudent = this.form.controls['all_student'].value;

    if (allStudent) {
      rows.forEach(row => {
        row.types = columns.map(i => {
          const index = this.items.report_additional_data.findIndex(item => this.matchAllStudent(item, {class_member_id: row.class_member_id, report_additional_detail_id: i.report_additional_detail_id}));
          let value = null;
          if (i.type === 'Checkbox') {
            value = index !== -1 ? (this.items.report_additional_data[index].value === 'true') : false;
          } else if (i.type === 'Text') {
            value = index !== -1 ? this.items.report_additional_data[index].value : null;
          } else if (i.type === 'Date') {
            value = index !== -1 ? (this.items.report_additional_data[index].value !== null ? new Date(this.items.report_additional_data[index].value) : null) : null;
          }
          return {
            ...i,
            report_additional_data_id: index !== -1 ? this.items.report_additional_data[index].report_additional_data_id : null,
            value,
          };
        });
        this.items.items.push(row);
      });
    } else {
      rows.forEach(row => {
        row.types = columns.map(i => {
          const index = this.items.report_additional_data.findIndex(item => this.matchMapping(item, {academic_calendar_id: row.academic_calendar_id, report_additional_detail_id: i.report_additional_detail_id}));
          let value = null;
          if (i.type === 'Checkbox') {
            value = index !== -1 ? (this.items.report_additional_data[index].value === 'true') : false;
          } else if (i.type === 'Text') {
            value = index !== -1 ? this.items.report_additional_data[index].value : null;
          } else if (i.type === 'Date') {
            value = index !== -1 ? (this.items.report_additional_data[index].value !== null ? new Date(this.items.report_additional_data[index].value) : null) : null;
          }
          return {
            ...i,
            report_additional_data_id: index !== -1 ? this.items.report_additional_data[index].report_additional_data_id : null,
            value,
          };
        });
        this.items.items.push(row);
      });
    }
  }

  onSubmit() {
    if (this.form.invalid) {
      return;
    }
    this.loading.save = true;
    if (this.subscription.save) {
      this.subscription.save.unsubscribe();
    }
    this.subscription.save = this
      .reportCardService
      .reportAdditionalDataUpdate(
        this.form.controls['report_additional_category_id'].value, {
          ...this.form.value,
          report_additional_data: this.items.items,
        },
      )
      .subscribe(
        (response: any) => {
          if (response.status) {
            this.loading.save = false;
            this.toastr.success('Edit Report Additional Data Success', 'Success');
            window.location.reload();
          } else {
            this.toastr.danger(response.message, 'Error');
            this.loading.save = false;
          }
          this.ref.detectChanges();
        }, err => {
          this.message.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error);
          this.loading.save = false;
          this.ref.detectChanges();
        });
  }


  onChangeReportAdditionalDetail(item): void {
    this.form2.controls['report_additional_detail_id'].setValue(item ? item.report_additional_detail_id : null);
    this.form2.controls['type'].setValue(item ? item.type : null);

    this.form2.controls['value'].setValue(null);
    if (item) {
      if (item.type === 'Checkbox') {
        this.form2.controls['value'].setValue(false);
      }
    }
  }

  onSubmitComment(): void {
    this.items.items.forEach(item => {
      const index = item.types.findIndex(i => +i.report_additional_detail_id === +this.form2.controls['report_additional_detail_id'].value);
      if (index !== -1) {
        item.types[index].value = this.form2.controls['value'].value;
      }
    });
    this.modal.dismissAll();
    this.ref.detectChanges();
  }

  clearForm2(): void {
    this.form2.controls['report_additional_detail_id'].setValue(null);
    this.form2.controls['type'].setValue(null);
    this.form2.controls['value'].setValue(null);
  }

  open(): void {
    this.modalRef = this.modal.open(this.modalGenerate, {
      centered: true,
      size: 'sm',
    });
  }

  clearItems(): void {
    this.items.rows = [];
    this.items.columns = [];
    this.items.report_additional_data = [];
    this.items.items = [];
  }

  getReportAdditionalDetail(): void {
    this.clearItems();
    if (this.subscription.table) {
      this.subscription.table.unsubscribe();
    }
    this.loading.table = true;
    this.subscription.table =
      this.reportCardService
        .reportAdditionalDataList(
          this.form.controls['report_additional_category_id'].value, {
            academic_year: this.form.controls['academic_year'].value,
            period_id: this.form.controls['period_id'].value,
            school_level_id: this.form.controls['school_level_id'].value,
            school_location_id: this.form.controls['school_location_id'].value,
            report_additional_category_id: this.form.controls['report_additional_category_id'].value,
            all_student: this.form.controls['all_student'].value,
            is_term: this.form.controls['is_term'].value,
            year_level_id: this.form.controls['year_level_id'].value,
            class_id: this.form.controls['class_id'].value,
            type: this.form.controls['type'].value,
          })
        .subscribe(response => {
          if (response.status) {
            this.items = response.data;
            this.items.items = [];
            this.generateReportAdditionalData();
          } else {
            this.message.error = 'No report additional detail data found!';
            this.toastr.danger(response.message);
          }
          this.loading.table = false;
          this.ref.detectChanges();
        }, error => {
          this.message.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.table = false;
          this.ref.detectChanges();
        });
  }
}
