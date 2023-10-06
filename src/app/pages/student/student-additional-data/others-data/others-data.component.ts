import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {FormBuilder, FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {StudentService} from '../../../../@core/api/student.service';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';
import {TranslateService} from '@ngx-translate/core';
import {saveAs} from 'file-saver';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'skr-others-data',
  templateUrl: './others-data.component.html',
  styleUrls: ['./others-data.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OthersDataComponent implements OnInit {

  @ViewChild('othersDataExportModal') othersDataExportModal;

  paramForm: FormGroup;
  students = null;
  additionalCategories = [];
  categories = [];
  deletedAdditionalData = [];
  additionalCategoryNull = null;
  removedStudentAdditionalCategories = [];
  isValidOthersData = null;

  allColumnChecked = false;

  loading = {
    additional_category: false,
    init: false,
    others_data: false,
    submit: false,
    export_excel: false,
  };

  subscriber = {
    additional_category: null,
    others_data: null,
    submit: null,
    export_excel: null,
  };

  validation = {
    category: true,
  };

  error = null;
  modalRef = null;

  constructor(
    private studentService: StudentService,
    private toastr: NbToastrService,
    private router: Router,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private ref: ChangeDetectorRef,
    private translateService: TranslateService,
    private modal: NgbModal,
  ) {

  }

  ngOnInit() {
    this.initFormParam();
    this.getAdditionalCategories();
    this.loading.init = false;
  }

  initFormParam() {
    this.paramForm = new FormGroup({
      'academic_year': new FormControl(null, Validators.required),
      'period_id': new FormControl(null, Validators.required),
      'period_name': new FormControl(null, Validators.required),
      'school_location_id': new FormControl(null, Validators.required),
      'school_location_name': new FormControl(null, Validators.required),
      'school_level_id': new FormControl(null, Validators.required),
      'school_level_name': new FormControl(null, Validators.required),
      'year_level_id': new FormControl(null, Validators.required),
      'year_level_name': new FormControl(null, Validators.required),
      'pathway_id': new FormControl(null, Validators.required),
      'pathway_name': new FormControl(null, Validators.required),
      'class_id': new FormControl(null, Validators.required),
      'class_name': new FormControl(null, Validators.required),
    });
  }

  onChangeAcademicYear(item) {
    this.paramForm.controls['academic_year'].markAsTouched();
    this.paramForm.controls['academic_year'].setValue(item ? item.academic_year : null);

    this.paramForm.controls['period_id'].markAsTouched();
    this.paramForm.controls['period_id'].setValue(item ? item.period_id : null);

    this.paramForm.controls['period_name'].setValue(item ? item.period_name : null);

    this.paramForm.controls['school_location_id'].setValue(null);
    this.paramForm.controls['school_location_name'].setValue(null);
    this.paramForm.controls['school_level_id'].setValue(null);
    this.paramForm.controls['school_level_name'].setValue(null);
    this.paramForm.controls['year_level_id'].setValue(null);
    this.paramForm.controls['year_level_name'].setValue(null);
    this.paramForm.controls['pathway_id'].setValue(null);
    this.paramForm.controls['pathway_name'].setValue(null);
    this.paramForm.controls['class_id'].setValue(null);
    this.paramForm.controls['class_name'].setValue(null);
  }

  onChangeSchoolLevelRelation(item) {
    this.paramForm.controls['school_location_id'].markAsTouched();
    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    this.paramForm.controls['school_level_id'].markAsTouched();
    this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.paramForm.controls['school_location_name'].setValue(item ? item.school_location_name : null);
    this.paramForm.controls['school_level_name'].setValue(item ? item.school_level_name : null);

    this.paramForm.controls['year_level_id'].setValue(null);
    this.paramForm.controls['year_level_name'].setValue(null);
    this.paramForm.controls['pathway_id'].setValue(null);
    this.paramForm.controls['pathway_name'].setValue(null);
    this.paramForm.controls['class_id'].setValue(null);
    this.paramForm.controls['class_name'].setValue(null);
  }

  onChangeYearLevel(item) {
    this.paramForm.controls['year_level_id'].markAsTouched();
    this.paramForm.controls['year_level_id'].setValue(item ? item.year_level_id : null);
    this.paramForm.controls['year_level_name'].setValue(item ? item.year_level_name : null);

    this.paramForm.controls['pathway_id'].markAsTouched();
    this.paramForm.controls['pathway_id'].setValue(item ? item.pathway_id : null);
    this.paramForm.controls['pathway_name'].setValue(item ? item.pathway_name : null);

    this.paramForm.controls['class_id'].setValue(null);
    this.paramForm.controls['class_name'].setValue(null);
  }

  onChangeClass(item) {
    this.paramForm.controls['class_id'].markAsTouched();
    this.paramForm.controls['class_id'].setValue(item ? +item.class_id : null);

    this.paramForm.controls['class_name'].setValue(item ? item.class_name : null);

    this.getFilteredStudentAdditionalData();
  }

  getAdditionalCategories(): void {
    if (this.subscriber.additional_category) {
      this.subscriber.additional_category.unsubscribe();
    }

    this.loading.additional_category = true;
    this.subscriber.additional_category =
      this
        .studentService
        .getAdditionalCategory()
        .subscribe(res => {
          if (res.status) {
            this.categories = res.data;
            this.categories.forEach(i => {
              i.marked = false;
              i.checked = false;
            });
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.additional_category = false;
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.additional_category = false;
          this.ref.detectChanges();
        });
  }

  getFilteredStudentAdditionalData() {
    if (!this.paramForm.controls['class_id'].value) {
      return;
    }

    if (this.subscriber.others_data) {
      this.subscriber.others_data.unsubscribe();
    }
    this.loading.others_data = true;
    this.students = [];
    this.additionalCategories = [];
    this.deletedAdditionalData = [];
    this.subscriber.others_data =
      this
        .studentService
        .getFilteredStudentAdditionalData(this.paramForm.value)
        .subscribe(response => {
          if (response.status) {
            this.removedStudentAdditionalCategories = [];
            this.students = response.data;
            if (this.students.length > 0) {
              this.additionalCategories = this.students[0]['additional_data'];
              this.additionalCategories = this.additionalCategories.map(i => {
                this.removedStudentAdditionalCategories.push(i);
                return i.additional_category_id;
              });
              this.isValidOthersData = true;
            }
          } else {
            this.isValidOthersData = false;
            this.error = response.message;
            this.toastr.danger(this.error, code.error.error);
          }
          this.loading.others_data = false;
          this.ref.detectChanges();
        }, error => {
          this.isValidOthersData = false;
          this.loading.others_data = false;
          this.error = code.error.internal_server_error;
          this.toastr.danger(this.error, code.error.error);
          this.ref.detectChanges();
        });
  }

  onChangeStudentAdditionalCategory(item, index) {
    this.students.forEach(student => {
      student.additional_data[index].additional_category_id = item.additional_category_id;
    });
  }

  onPopAdditionalCategory() {
    this.students.forEach(student => {
      const data = student.additional_data.pop();
      this.deletedAdditionalData.push(data);
    });
    this.additionalCategories.pop();
  }

  onPushAdditionalCategory(item) {
    if (item) {
      this.students.forEach(student => {
        student.additional_data.push({
          'student_additional_data_id': null,
          'additional_category_id': item.additional_category_id,
          'additional_description': '',
          'student_id': student.student_id,
          'school_level_id': this.paramForm.get('school_level_id').value,
        });
      });
      this.additionalCategories.push(item.additional_category_id);
      this.additionalCategoryNull = null;
      this.removedStudentAdditionalCategories.push(item);
    }
  }

  onBoldCategory(): void {
    if (this.additionalCategories.length > 0) {
      for (let i = 0; i < this.additionalCategories.length; i++) {
        const index = this.categories.findIndex(j => +j.additional_category_id === +this.additionalCategories[i]);
        if (index < 0) {
          continue;
        }
        this.categories[index].marked = true;
      }
    }
  }

  onResetCheckbox(): void {
    this.allColumnChecked = false;
    this.categories.forEach(i => {
      i.marked = false;
      i.checked = false;
    });
  }

  onOpenExportPopup(): void {
    this.onResetCheckbox();
    this.onBoldCategory();
    this.modalRef = this.modal.open(this.othersDataExportModal, {
      centered: true,
      size: 'xl',
    });
  }

  onCheckAllColumn(item): void {
    this.allColumnChecked = item;
    this.categories.forEach(i => {
      i.checked = item;
    });
    this.validation.category = this.categories.filter(i => i.checked === true).length === 0;
  }

  onCheckColumn(item, index): void {
    this.categories[index].checked = item;
    this.allColumnChecked = this.categories.filter(i => i.checked === true).length === this.categories.length;
    this.validation.category = this.categories.filter(i => i.checked === true).length === 0;
  }

  onExportExcel(): void {
    if (this.subscriber.export_excel && !this.subscriber.export_excel.closed) {
      return;
    }

    this.loading.export_excel = true;
    this.subscriber.export_excel =
      this
        .studentService
        .additionalDataExportExcel({
          ...this.paramForm.value,
          additional_categories: JSON.stringify(this.categories.filter(i => i.checked === true)),
        })
        .subscribe(res => {
          saveAs(res, 'additional-data.xlsx');

          this.loading.export_excel = false;
          this.ref.markForCheck();
        }, error => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.export_excel = false;
          this.ref.markForCheck();
        });
  }

  onClickSave($event) {
    if ($event) {
      if (this.subscriber.submit) {
        this.subscriber.submit.unsubscribe();
      }
      this.loading.submit = true;
      const data = {
        'students': this.students,
        'deleted_additional_data': this.deletedAdditionalData,
      };
      this.subscriber.submit =
        this
          .studentService
          .saveStudentAdditionalData(data)
          .subscribe((response: any) => {
            if (response.status) {
              this.translateService.get('menu_student_additional_data.others_data_list')
                .subscribe(text => {
                  this.toastr.success(text.save_data_success, code.success.success, {
                    destroyByClick: true,
                    duration: 2000,
                    icon: 'checkmark-circle-outline',
                  });
                  this.router.navigate(['./'], {relativeTo: this.route});
                });
              this.getFilteredStudentAdditionalData();
            } else {
              this.error = response.message;
              this.toastr.danger(response.message, code.error.error);
            }
            this.loading.submit = false;
            this.ref.detectChanges();
          }, error => {
            this.loading.submit = false;
            this.error = code.error.internal_server_error;
            this.toastr.danger(this.error, code.error.error);
          });
    }
  }
}
