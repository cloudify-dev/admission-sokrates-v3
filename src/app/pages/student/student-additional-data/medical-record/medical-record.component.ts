import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnInit,
  TemplateRef,
} from '@angular/core';
import {FormBuilder, FormControl, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import {StudentService} from '../../../../@core/api/student.service';
import {NbDialogRef, NbDialogService, NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';
import {saveAs} from 'file-saver';

@Component({
  selector: 'skr-medical-record',
  templateUrl: './medical-record.component.html',
  styleUrls: ['./medical-record.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MedicalRecordComponent implements OnInit {

  reportData: FormGroup;
  medicalRecordForm: FormGroup;

  loading = {
    init: false,
    medical_record: false,
    export_excel: false,
    modal_view: false,
    submit: false,
  };

  subscription = {
    init: null,
    export_excel: null,
    medical_record: null,
    modal_view: null,
    submit: null,
  };

  dateNow: Date;
  newDate: any;
  categoryListHidden: any = [];
  categoryListShow: any = [];
  medicalList: any;
  categoryToAdd: any;
  categoryList: any = [];
  requestList: any = [];
  todayDate: any = new Date();
  choosenDate: any;
  medicalRecordStatuses: Array<any>;
  priorityMedicalRecordCategories: Array<any>;
  lowerCasePriorityMedicalRecordCategories: any;

  classId = null;
  modal: NbDialogRef<any>;
  dates = [];
  isCheckedDate = null;
  latestDataChecked = null;
  isValidMedicalRecord = null;
  isValidVisitDate = null;

  error = null;

  constructor
  (
    private studentService: StudentService,
    private toastr: NbToastrService,
    private router: Router,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private ref: ChangeDetectorRef,
    private dialogService: NbDialogService,
    private translateService: TranslateService,
  ) {
  }

  ngOnInit() {
    this.dateNow = new Date();
    this.choosenDate = this.formatDate(new Date());
    this.initReportData();
    this.initForm();
    this.formatDate(this.dateNow);
    this.getMedicalRecordStatus();
    this.getPriorityMedicalRecordCategory();
  }

  initReportData() {
    this.reportData = new FormGroup({
      'academic_year': new FormControl(null),
      'period_id': new FormControl(null),
      'period_name': new FormControl(null),
      'school_location_id': new FormControl(null),
      'school_location_name': new FormControl(null),
      'school_level_id': new FormControl(null),
      'school_level_name': new FormControl(null),
      'year_level_id': new FormControl(null),
      'year_level_name': new FormControl(null),
      'pathway_id': new FormControl(null),
      'pathway_name': new FormControl(null),
      'class_id': new FormControl(null),
      'class_name': new FormControl(null),
      'visit_date': new FormControl(null),
    });
  }

  initForm() {
    this.medicalRecordForm = new FormGroup({
      'choosen_date': new FormControl(null),
      'student_medical_record_visit_id': new FormControl(null),
      'visit_date': new FormControl(null),
      'student_id': new FormControl(null),
      'student_name': new FormControl(null),
      'mata': new FormControl(null),
      'telinga': new FormControl(null),
      'hidung': new FormControl(null),
      'tinggi_badan': new FormControl(null),
      'berat_badan': new FormControl(null),
      'jantung': new FormControl(null),
      'perut': new FormControl(null),
      'gigi': new FormControl(null),
      'kulit': new FormControl(null),
      'lingkar_kepala': new FormControl(null),
      'catatan_khusus': new FormControl(null),
      'setItem': new FormControl(false),
      'category_to_add': new FormControl(false),
      'category': new FormControl(null),
    });
  }

  onChangeAcademicYear(item) {
    this.reportData.controls['academic_year'].markAsTouched();
    this.reportData.controls['academic_year'].setValue(item ? item.academic_year : null);

    this.reportData.controls['period_id'].markAsTouched();
    this.reportData.controls['period_id'].setValue(item ? item.period_id : null);

    this.reportData.controls['period_name'].setValue(item ? item.period_name : null);

    this.reportData.controls['school_location_id'].setValue(null);
    this.reportData.controls['school_location_name'].setValue(null);
    this.reportData.controls['school_level_id'].setValue(null);
    this.reportData.controls['school_level_name'].setValue(null);
    this.reportData.controls['pathway_id'].setValue(null);
    this.reportData.controls['pathway_name'].setValue(null);
    this.reportData.controls['year_level_id'].setValue(null);
    this.reportData.controls['year_level_name'].setValue(null);
    this.reportData.controls['class_id'].setValue(null);
    this.reportData.controls['class_name'].setValue(null);
  }

  onChangeSchoolLevelRelation(item) {
    this.reportData.controls['school_location_id'].markAsTouched();
    this.reportData.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.reportData.controls['school_level_id'].markAsTouched();
    this.reportData.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.reportData.controls['school_location_name'].setValue(item ? item.school_location_name : null);
    this.reportData.controls['school_level_name'].setValue(item ? item.school_location_name : null);

    this.reportData.controls['pathway_id'].setValue(null);
    this.reportData.controls['pathway_name'].setValue(null);
    this.reportData.controls['year_level_id'].setValue(null);
    this.reportData.controls['year_level_name'].setValue(null);
    this.reportData.controls['class_id'].setValue(null);
    this.reportData.controls['class_name'].setValue(null);
  }

  onChangeYearLevel(item) {
    this.reportData.controls['year_level_id'].markAsTouched();
    this.reportData.controls['year_level_id'].setValue(item ? item.year_level_id : null);

    this.reportData.controls['pathway_id'].markAsTouched();
    this.reportData.controls['pathway_id'].setValue(item ? item.pathway_id : null);

    this.reportData.controls['year_level_name'].setValue(item ? item.year_level_name : null);
    this.reportData.controls['pathway_name'].setValue(item ? item.pathway_name : null);

    this.reportData.controls['class_id'].setValue(null);
    this.reportData.controls['class_name'].setValue(null);
  }

  onChangeClass(item) {
    this.reportData.controls['class_id'].markAsTouched();
    this.reportData.controls['class_id'].setValue(item ? item.class_id : null);

    this.reportData.controls['class_name'].setValue(item ? item.class_name : null);

    if (item) {
      this.getMedicalRecordStatus();
      this.getMedicalRecords(this.reportData.controls['class_id'].value, this.formatDateForApi(this.todayDate));
    }
  }

  formatDateForApi(date) {
    const day = date.getDate();
    const monthIndex = date.getMonth() + 1;
    const year = date.getFullYear();

    return year + '-' + monthIndex + '-' + day;
  }

  formatDate(date) {
    const monthNames = [
      'January', 'February', 'March',
      'April', 'May', 'June', 'July',
      'August', 'September', 'October',
      'November', 'December',
    ];

    const day = date.getDate();
    const monthIndex = date.getMonth();
    const year = date.getFullYear();
    const monthNumber = parseInt(monthIndex, null) + 1;
    this.newDate = year + '-' + monthNumber + '-' + day;

    return day + ' ' + monthNames[monthIndex] + ' ' + year;
  }

  changeDate(date) {
    this.choosenDate = this.formatDate(date);
    if (this.reportData.controls['class_id'].value) {
      this.getMedicalRecords(this.reportData.controls['class_id'].value, this.formatDateForApi(date));
    }
  }

  addDate(date) {
    const parts = date.split('-');
    const dt = new Date(
      parseInt(parts[0], 10),
      parseInt(parts[1], 10) - 1,
      parseInt(parts[2], 10),
    );
    dt.setDate(dt.getDate() + 1);
    parts[0] = '' + dt.getFullYear();
    parts[1] = '' + (dt.getMonth() + 1);
    if (parts[1].length < 2) {
      parts[1] = '0' + parts[1];
    }
    parts[2] = '' + dt.getDate();
    if (parts[2].length < 2) {
      parts[2] = '0' + parts[2];
    }
    return parts.join('-');
  }

  setItemToTrue(item) {
    item.setItem = true;
  }

  createCategoryMapName(categoryList) {
    const categoryMapName = [];

    categoryList.forEach(element => {
      categoryMapName[element.category_name] = element;
    });

    return categoryMapName;
  }

  getMedicalRecords(classId: number, date) {
    if (!this.reportData.controls['class_id'].value) {
      return;
    }
    if (this.subscription.medical_record) {
      this.subscription.medical_record.unsubscribe();
    }
    this.loading.medical_record = true;
    this.categoryList = [];
    this.medicalList = [];
    this.subscription.medical_record =
      this
        .studentService
        .getMedicalRecordList({
          class_id: classId,
          visit_date: date,
        })
        .subscribe(response => {
          if (response.status) {
            this.categoryList = response['data']['categoryList'];
            this.medicalList = response['data']['medicalList'];

            this.categoryListShow = [];
            this.categoryListHidden = [];
            response['data']['categoryList'].forEach(element => {
              element['category_display'] = this.normalizeName(element.category_name);
              if (element.is_used || element.priority) {
                this.categoryListShow.push(element);
              } else {
                this.categoryListHidden.push(element);
              }
            });
            this.isValidMedicalRecord = true;
          } else {
            this.isValidMedicalRecord = false;
            this.error = response.message;
            this.toastr.danger(response.message);
          }
          this.loading.medical_record = false;
          this.ref.detectChanges();
        }, error => {
          this.isValidMedicalRecord = false;
          this.loading.medical_record = false;
          this.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error);
          this.ref.detectChanges();
        });
  }

  addColumn(category) {
    if (category.category_name !== 'Category') {
      category.is_temporary = true;
      this.categoryListShow.push(category);
      this.categoryListHidden = this.categoryListHidden.filter(item => item.category_name !== category.category_name);
      this.categoryToAdd = {
        category_display: 'Category',
        category_name: 'Category',
        is_priority: false,
        is_radio: true,
      };
    }
  }

  removeColumn() {
    const lastCategory = this.categoryListShow.pop();
    if (!lastCategory.is_temporary) {
      this.categoryListShow.push(lastCategory);
    } else {
      this.categoryListHidden.push(lastCategory);
      this.categoryListHidden = this.categoryListHidden.slice();
    }
  }

  normalizeName(string) {
    return string
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }

  getMedicalRecordStatus() {
    if (this.subscription.init) {
      this.subscription.init.unsubscribe();
    }
    this.loading.init = true;
    this.subscription.init =
      this
        .studentService
        .getMedicalRecordStatuses()
        .subscribe(response => {
          if (response.status) {
            this.medicalRecordStatuses = response.data;
          } else {
            this.error = response.message;
            this.toastr.danger(response.message, code.error.error);
          }
          this.ref.detectChanges();
          this.loading.init = false;
        }, error => {
          this.loading.init = false;
          this.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
        });
  }

  getPriorityMedicalRecordCategory() {
    if (this.subscription.init) {
      this.subscription.init.unsubscribe();
    }
    this.loading.init = true;
    this.subscription.init =
      this
        .studentService
        .getPriorityMedicalCategory()
        .subscribe(response => {
          if (response.status) {
            this.priorityMedicalRecordCategories = response.data;
            this.lowerCasePriorityMedicalRecordCategories = this.priorityMedicalRecordCategories.map(i => {
              return {
                medical_record_category_id: i.medical_record_category_id,
                category_name: i.category_name.toLocaleLowerCase().replace(/ /g, '_'),
              };
            });
          } else {
            this.error = response.message;
            this.toastr.danger(response.message);
          }
          this.ref.detectChanges();
          this.loading.init = false;
        }, error => {
          this.loading.init = false;
          this.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error);
        });
  }

  createRequestList(categoryList, medicalList, newDate) {
    const requestList = [];
    const categoryMapName = this.createCategoryMapName(categoryList);
    medicalList.forEach(function (student) {
      for (const key in student.medical_record) {
        if (key && key !== '') {
          const key2 = key.toLocaleLowerCase().replace(/ /g, '_');
          requestList.push({
            student_id: student.student_id,
            visit_date: newDate,
            medical_record_category_id: categoryMapName[key2].medical_record_category_id,
            value: student.medical_record[key2],
            category_name: key2,
            priority: categoryMapName[key2].priority,
            is_radio: categoryMapName[key2].is_radio,
          });
        }
      }
    });

    return requestList;
  }

  getMedicalRecordVisitDate() {
    if (this.subscription.modal_view) {
      this.subscription.modal_view.unsubscribe();
    }
    this.loading.modal_view = true;
    this.subscription.modal_view =
      this
        .studentService
        .getMedicalRecordVisitDate({
          class_id: this.classId,
        })
        .subscribe(response => {
          if (response.status) {
            this.dates = response.data;
            for (let i = 0; i < this.dates.length; i++) {
              this.dates[i].visit_date = this.addDate(this.dates[i].visit_date.slice(0, 10));
            }
            this.isValidVisitDate = true;
          } else {
            this.isValidVisitDate = false;
            this.error = response.message;
            this.toastr.danger(response.message);
          }
          this.ref.detectChanges();
          this.loading.modal_view = false;
        }, error => {
          this.isValidVisitDate = false;
          this.loading.modal_view = false;
          this.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error);
        });
  }

  onClickView(dialog: TemplateRef<any>) {
    this.classId = this.reportData.get('class_id').value;
    this.modal = this.dialogService.open(dialog);
    this.getMedicalRecordVisitDate();
  }

  onCheckDate(idx) {
    this.isCheckedDate = !!this.dates.find(i => i.checked === true);
    this.latestDataChecked = false;
    for (let i = 0; i < this.dates.length; i++) {
      if (i !== idx) {
        this.dates[i].checked = false;
      }
    }

    if (this.dates[idx].checked === true) {
      this.reportData.controls['visit_date'].setValue(this.dates[idx].visit_date);
    }
  }

  onCheckLatestData() {
    this.dates.forEach(i => i.checked = false);
    this.isCheckedDate = false;
  }

  onClickSave($event) {
    if ($event) {
      if (this.subscription.submit) {
        this.subscription.submit.unsubscribe();
      }
      this.loading.submit = true;
      this.requestList = this.createRequestList(this.categoryList, this.medicalList, this.newDate);
      this.subscription.submit =
        this
          .studentService
          .saveMedicalRecord(
            this.requestList,
          ).subscribe(response => {
          if (response.status) {
            this.translateService.get('menu_student_additional_data.medical_record_list')
              .subscribe(text => {
                this.toastr.success(text.save_data_success, code.success.success, {
                  destroyByClick: true,
                  duration: 2000,
                  icon: 'checkmark-circle-outline',
                });
                this.router.navigate(['../'], {relativeTo: this.route});
              });
          } else {
            this.error = response.message;
            this.toastr.danger(response.message);
          }
          this.loading.submit = false;
          this.ref.detectChanges();
        }, error => {
          this.loading.submit = false;
          this.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error);
        });
    }
  }

  onExportExcel(): void {
    if (this.subscription.export_excel && !this.subscription.export_excel.closed) {
      return;
    }

    this.loading.export_excel = true;
    this.subscription.export_excel = this.studentService.medicalRecordExportExcel({
      ...this.reportData.value,
      type: this.latestDataChecked ? 'BY_LATEST_DATA' : 'BY_DATE',
    })
      .subscribe(res => {
        saveAs(res, 'Medical-Record.xlsx');

        this.loading.export_excel = false;
        this.ref.markForCheck();
      }, error => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.export_excel = false;
        this.ref.markForCheck();
      });
  }
}
