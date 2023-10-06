import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Input,
  OnInit,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {Student} from '../../../../../../@core/data/student';
import {FormControl, FormGroup} from '@angular/forms';
import {TranslateService} from '@ngx-translate/core';
import {StudentDataService} from '../../../../../../@core/api/student-data.service';
import {PageInfo, PageParam} from '../../../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {NbDialogService, NbToastrService} from '@nebular/theme';
import {code} from '../../../../../../@core/data/code';
import {AcademicService} from '../../../../../../@core/api/academic.service';

@Component({
  selector: 'skr-student-medical-record-form-data',
  templateUrl: './student-medical-record.component.html',
  styleUrls: ['./student-medical-record.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentMedicalRecordFormDataComponent implements OnInit {

  @Input() student: any;
  @ViewChild('tableStudentMedicalVisitRecord') table: any;
  @ViewChild('tableStudentMedicalCondition') tableCondition: any;

  id: number;
  date: any;
  students: Student;
  academicYear: string = null;
  medicalVisitRecordForm: FormGroup;
  studentMedicalVisitRecordLength: any;
  studentMedicalVisitCategories: Array<any>;
  studentMedicalVisitCategoriesHasData: boolean;

  studentMedicalRecord: any = {
    student_blood_type: null,
    student_has_limited_physical_activity: null,
    student_has_special_equipment_needs: null,
    student_has_sensitive: null,
    student_has_regular_consumption: null,
    desc_has_other_concern: null,
    desc_has_regular_consumption: null,
    desc_has_special_equipment_needs: null,
    desc_has_limited_physical_activity: null,
    desc_has_related_surgeries: null,
  };

  studentMedicalVisitRecord: any = [{
    visit_date: null,
    history: null,
    diagnosis: null,
    treatment: null,
    height: null,
    weight: null,
    blood_pressure: null,
  }];

  pageParam = new PageParam({
    sorts: [
      {prop: 'visit_date', dir: SortDirection.asc},
      {prop: 'history', dir: SortDirection.asc},
      {prop: 'diagnosis', dir: SortDirection.asc},
      {prop: 'treatment', dir: SortDirection.asc},
      {prop: 'height', dir: SortDirection.asc},
      {prop: 'weight', dir: SortDirection.asc},
      {prop: 'blood_pressure', dir: SortDirection.asc},
    ],
  });

  loading = {
    table: 0,
    init: false,
    profile: false,
    save: false,
  };

  sortType = SortType;
  cache: Array<boolean>;
  error: any;
  dialogRef = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private studentDataService: StudentDataService,
    private academicService: AcademicService,
    private translate: TranslateService,
    private ref: ChangeDetectorRef,
    private dialogService: NbDialogService,
    private translateService: TranslateService,
  ) {
  }

  ngOnInit() {
    this.id = this.student.student_id;
    this.studentMedicalVisitRecord = this.student?.student_medical_visit_record;
    this.initForm(this.date, this.id);
    this.getCurrentAcademicYear();
    this.getStudentMedicalRecord();
    this.getStudentMedicalVisitRecord();
  }

  initForm(date, id) {
    this.medicalVisitRecordForm = new FormGroup({
      'student_id': new FormControl(id),
      'visit_date': new FormControl(date),
      'history': new FormControl(null),
      'diagnosis': new FormControl(null),
      'treatment': new FormControl(null),
      'height': new FormControl(null),
      'weight': new FormControl(null),
      'blood_pressure': new FormControl(null),
    });
  }

  getStudentMedicalRecord() {
    const value = this.student?.student_medical_record;
    if (value && value.student_medical_record_id !== 0 && value.student_medical_record_id !== null) {
      this.studentMedicalRecord = {
        student_blood_type: value.student_blood_type,
        student_has_limited_physical_activity: value.student_has_limited_physical_activity,
        student_has_special_equipment_needs: value.student_has_special_equipment_needs,
        student_has_sensitive: value.student_has_sensitive,
        desc_has_sensitive: value.desc_has_sensitive,
        student_has_regular_consumption: value.student_has_regular_consumption,
        student_has_related_surgeries: value.student_has_related_surgeries,
        student_has_other_concern: value.student_has_other_concern, // Eko 6 Jun 23, bugs fix
        desc_has_other_concern: value.desc_has_other_concern,
        desc_has_regular_consumption: value.desc_has_regular_consumption,
        desc_has_special_equipment_needs: value.desc_has_special_equipment_needs,
        desc_has_limited_physical_activity: value.desc_has_limited_physical_activity,
        desc_has_related_surgeries: value.desc_has_related_surgeries,
      };
    }
  }

  onEdit() {
    this.router.navigate([`../../${this.id}/medical-record-edit`], {relativeTo: this.route});
  }

  onClickView(dialog: TemplateRef<any>) {
    this.dialogRef = this.dialogService.open(dialog);
  }

  onClickSave() {
    this.loading.save = true;
    const value = this.medicalVisitRecordForm.value;

    if (
      value.visit_date === null || value.history === null || value.diagnosis === null || value.treatment === null || value.height === null
      || value.weight === null || value.blood_pressure === null
    ) {
      this.loading.save = false;
      this.toastr.warning('Please Fill All Field', 'Error!');
      return;
    }

    // tampilan datepicker itu 13 mei, tapi value sebenarnya itu somehow jadi 12 mei --> ngebug
    // validasi datepicker, yang kesave biar +1 hari
    const visitDate = new Date(value.visit_date);
    value.visit_date = new Date(visitDate.setMinutes(visitDate.getMinutes() - visitDate.getTimezoneOffset())).toISOString();

    this.studentDataService.studentMedicalRecordVisitCreate(value)
      .subscribe(response => {
        if (response.status) {
          this.loading.save = false;
          this.translateService.get('student_data.medical_record')
            .subscribe(text => {
              this.toastr.success(text.add_medical_visit_record, code.success.success, {
                destroyByClick: true,
                duration: 2000,
                icon: 'checkmark-circle-outline',
              });
              this.dialogRef.close();
              window.location.reload();
            });
        } else {
          this.loading.save = false;
          this.error = response.message;
          this.toastr.danger(response.message);
        }
        this.loading.save = false;
        this.ref.detectChanges();
      }, error => {
        this.loading.save = false;
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
      });
  }

  getStudentMedicalVisitRecord() {
    this.loading.init = true;
    this.studentDataService.studentMedicalRecordVisitDetail(this.id)
      .subscribe(response => {
        if (response.status) {
          this.studentMedicalVisitCategories = response.data;
          this.studentMedicalVisitCategoriesHasData = this.studentMedicalVisitCategories.length > 0;
          if (this.studentMedicalVisitCategoriesHasData) {
            this.studentMedicalVisitRecordLength = Array(this.studentMedicalVisitCategories[0]['medical_visit_records'].length);
          }
          this.loading.init = false;
        } else {
          this.error = response.message;
          this.toastr.danger(response.message);
        }
        this.loading.init = false;
        this.ref.detectChanges();
      }, error => {
        this.loading.init = false;
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
      });
  }

  getCurrentAcademicYear() {
    this.loading.init = true;
    this.academicService.getCurrentAcademicYear()
      .subscribe(response => {
        if (response.status) {
          this.academicYear = response.data['academic_year'];
        } else {
          this.error = response.message;
          this.toastr.danger(response.message);
        }
        this.loading.init = false;
        this.ref.detectChanges();
      }, error => {
        this.loading.init = false;
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
      });
  }

  setPageSort($event) {
    if (!$event) {
      return;
    }
    this.pageParam.sorts = $event.sorts;
    this.setPage(null, true);
  }

  setPage(pageInfo: PageInfo = null, reset: boolean = false) {
    if (reset) {
      pageInfo = this.pageParam.resetPage(this.table.pageSize);
      this.cache = [];
    }

    this.pageParam.fromPageInfo(pageInfo);

    if (this.hasCache(pageInfo.pageSize)) {
      return;
    }

    if (this.cache) {
      this.cache = this.cache.fill(true, this.pageParam.offset, this.pageParam.offset + this.pageParam.size);
    }

    this.loading.table++;
    this.ref.detectChanges();

    this.loading.table--;
  }

  hasCache(pageSize) {
    if (!this.cache || this.cache.length === 0) {
      return false;
    }

    const foundCacheIndex = this.cache
      .slice(this.pageParam.offset, this.pageParam.offset + pageSize - 1)
      .indexOf(false);

    return foundCacheIndex < 0;
  }
}
