import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Input,
  OnInit,
  ViewChild,
} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {TranslateService} from '@ngx-translate/core';
import {FormGroup} from '@angular/forms';
import {PageInfo, PageParam} from '../../../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {NbToastrService} from '@nebular/theme';
import {StudentDataService} from '../../../../../../@core/api/student-data.service';
import {code} from '../../../../../../@core/data/code';

@Component({
  selector: 'skr-student-particulars-form',
  templateUrl: './student-particulars.component.html',
  styleUrls: ['./student-particulars.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentParticularsFormComponent implements OnInit {

  public static readonly PARENT_TYPE_FATHER = 'Father';
  public static readonly PARENT_TYPE_MOTHER = 'Mother';
  public static readonly PARENT_TYPE_GUARDIAN = 'Guardian';

  @Input() student: any;
  @ViewChild('tableStudentSibling') table: any;

  language: any;
  studentParentFather: any;
  studentParentMother: any;
  studentParentGuardian: any;
  studentSiblings: any;
  studentSchoolHistory: any;

  loading = {
    table: 0,
    init: false,
    delete: false,
  };

  validation = {
    student_parent_father: false,
    student_parent_mother: false,
    student_parent_guardian: false,
    student_siblings: true,
    school_history: true,
  };

  pageParam = new PageParam({
    sorts: [{prop: 'student_name', dir: SortDirection.asc}],
  });
  sortType = SortType;
  cache: Array<boolean>;
  error: any;

  constructor(
    private router: Router,
    private translate: TranslateService,
    private ref: ChangeDetectorRef,
    private route: ActivatedRoute,
    private studentService: StudentDataService,
    private toastr: NbToastrService,
  ) {
    this.student = new FormGroup({
      // active: new FormControl(null),
      // active_status: new FormControl(null),
      // address_line1: new FormControl(null),
      // admission_form_id: new FormControl(null),
      // alternative_email_address: new FormControl(null),
      // cellular_number: new FormControl(null),
      // child_status: new FormControl(null),
      // citv: new FormControl(null),
      // country_id: new FormControl(null),
      // current_address_line1: new FormControl(null),
      // current_city: new FormControl(null),
      // current_country_id: new FormControl(null),
      // current_districts: new FormControl(null),
      // current_postal_code: new FormControl(null),
      // current_province_id: new FormControl(null),
      // current_sub_district: new FormControl(null),
      // current_village: new FormControl(null),
      // date_or_birth: new FormControl(null),
      // distance_to_school: new FormControl(null),
      // districts: new FormControl(null),
      // email_address: new FormControl(null),
      // enroll_school_level_id: new FormControl(null),
      // enroll_school_location_id: new FormControl(null),
      // enroll_year_level_id: new FormControl(null),
      // enrollment_status: new FormControl(null),
      // gender: new FormControl(null),
      // identification_number: new FormControl(null),
      // join_date_school: new FormControl(null),
      // kitas_expired_date: new FormControl(null),
      // kitas_no: new FormControl(null),
      // living_with: new FormControl(null),
      // mailing_address_line1: new FormControl(null),
      // mailing_city: new FormControl(null),
      // maiilng_country_id: new FormControl(null),
      // mailing_districts: new FormControl(null),
      // mailing_postal_code: new FormControl(null),
      // mailing_province_id: new FormControl(null),
      // mailing_sub_district: new FormControl(null),
      // mailing_village: new FormControl(null),
      // most_used_lang: new FormControl(null),
      // nationality_id: new FormControl(null),
      // nis: new FormControl(null),
      // nis_school: new FormControl(null),
      // nisn: new FormControl(null),
      // non_active_datetime: new FormControl(null),
      // passport_expired_date: new FormControl(null),
      // passport_no: new FormControl(null),
      // phone_number: new FormControl(null),
      // place_of_birth: new FormControl(null),
      // postal_code: new FormControl(null),
      // province_id: new FormControl(null),
      // reason: new FormControl(null),
      // religion_id: new FormControl(null),
      // school_level_name: new FormControl(null),
      // school_location_name: new FormControl(null),
      // student_achievement: new FormControl(null),
      // student_additional_data: new FormControl(null),
      // student_id: new FormControl(null),
      // student_medical_record: new FormControl(null),
      // student_medical_visit_record: new FormControl(null),
      // student_name: new FormControl(null),
      // student_nickname: new FormControl(null),
      // student_parents: new FormControl(null),
      // student_photo_pathfile: new FormControl(null),
      // student_profile: new FormControl(null),
      // student_school_history: new FormControl(null),
      // student_siblings: new FormControl(null),
      // sub_district: new FormControl(null),
      // transport_to_school: new FormControl(null),
      // unpaid_school_fee: new FormControl(null),
      // user_uuid: new FormControl(null),
      // village: new FormControl(null),
      // year_level_name: new FormControl(null),
    });
    this.studentParentFather = new FormGroup({
      // address_line1: new FormControl(null),
      // cellular_number: new FormControl(null),
      // city: new FormControl(null),
      // country_id: new FormControl(null),
      // date_of_birth: new FormControl(null),
      // districts: new FormControl(null),
      // email: new FormControl(null),
      // employment_company: new FormControl(null),
      // gender: new FormControl(null),
      // identification_number: new FormControl(null),
      // job_title: new FormControl(null),
      // kitas_expired_date: new FormControl(null),
      // kitas_no: new FormControl(null),
      // last_education: new FormControl(null),
      // mailing_address_line1: new FormControl(null),
      // mailing_city: new FormControl(null),
      // mailing_country_id: new FormControl(null),
      // mailing_districts: new FormControl(null),
      // mailing_postal_code: new FormControl(null),
      // mailing_province_id: new FormControl(null),
      // mailing_sub_district: new FormControl(null),
      // mailing_village: new FormControl(null),
      // nationality_id: new FormControl(null),
      // office_address_line1: new FormControl(null),
      // office_city: new FormControl(null),
      // office_country_id: new FormControl(null),
      // office_districts: new FormControl(null),
      // office_phone: new FormControl(null),
      // office_postal_code: new FormControl(null),
      // office_province_id: new FormControl(null),
      // office_sub_district: new FormControl(null),
      // office_village: new FormControl(null),
      // parent_name: new FormControl(null),
      // parent_type: new FormControl(null),
      // passport_expired_date: new FormControl(null),
      // passport_no: new FormControl(null),
      // phone_number: new FormControl(null),
      // place_of_birth: new FormControl(null),
      // postal_code: new FormControl(null),
      // province_id: new FormControl(null),
      // relationship_to_student: new FormControl(null),
      // religion_id: new FormControl(null),
      // salary_range: new FormControl(null),
      // student_id: new FormControl(null),
      // student_parent_id: new FormControl(null),
      // student_primary_contact: new FormControl(null),
      // sub_district: new FormControl(null),
      // user_uuid: new FormControl(null),
      // village: new FormControl(null),
    });
    this.studentParentMother = new FormGroup({
      // address_line1: new FormControl(null),
      // cellular_number: new FormControl(null),
      // city: new FormControl(null),
      // country_id: new FormControl(null),
      // date_of_birth: new FormControl(null),
      // districts: new FormControl(null),
      // email: new FormControl(null),
      // employment_company: new FormControl(null),
      // gender: new FormControl(null),
      // identification_number: new FormControl(null),
      // job_title: new FormControl(null),
      // kitas_expired_date: new FormControl(null),
      // kitas_no: new FormControl(null),
      // last_education: new FormControl(null),
      // mailing_address_line1: new FormControl(null),
      // mailing_city: new FormControl(null),
      // mailing_country_id: new FormControl(null),
      // mailing_districts: new FormControl(null),
      // mailing_postal_code: new FormControl(null),
      // mailing_province_id: new FormControl(null),
      // mailing_sub_district: new FormControl(null),
      // mailing_village: new FormControl(null),
      // nationality_id: new FormControl(null),
      // office_address_line1: new FormControl(null),
      // office_city: new FormControl(null),
      // office_country_id: new FormControl(null),
      // office_districts: new FormControl(null),
      // office_phone: new FormControl(null),
      // office_postal_code: new FormControl(null),
      // office_province_id: new FormControl(null),
      // office_sub_district: new FormControl(null),
      // office_village: new FormControl(null),
      // parent_name: new FormControl(null),
      // parent_type: new FormControl(null),
      // passport_expired_date: new FormControl(null),
      // passport_no: new FormControl(null),
      // phone_number: new FormControl(null),
      // place_of_birth: new FormControl(null),
      // postal_code: new FormControl(null),
      // province_id: new FormControl(null),
      // relationship_to_student: new FormControl(null),
      // religion_id: new FormControl(null),
      // salary_range: new FormControl(null),
      // student_id: new FormControl(null),
      // student_parent_id: new FormControl(null),
      // student_primary_contact: new FormControl(null),
      // sub_district: new FormControl(null),
      // user_uuid: new FormControl(null),
      // village: new FormControl(null),
    });
    this.studentParentGuardian = new FormGroup({
      // address_line1: new FormControl(null),
      // cellular_number: new FormControl(null),
      // city: new FormControl(null),
      // country_id: new FormControl(null),
      // date_of_birth: new FormControl(null),
      // districts: new FormControl(null),
      // email: new FormControl(null),
      // employment_company: new FormControl(null),
      // gender: new FormControl(null),
      // identification_number: new FormControl(null),
      // job_title: new FormControl(null),
      // kitas_expired_date: new FormControl(null),
      // kitas_no: new FormControl(null),
      // last_education: new FormControl(null),
      // mailing_address_line1: new FormControl(null),
      // mailing_city: new FormControl(null),
      // mailing_country_id: new FormControl(null),
      // mailing_districts: new FormControl(null),
      // mailing_postal_code: new FormControl(null),
      // mailing_province_id: new FormControl(null),
      // mailing_sub_district: new FormControl(null),
      // mailing_village: new FormControl(null),
      // nationality_id: new FormControl(null),
      // office_address_line1: new FormControl(null),
      // office_city: new FormControl(null),
      // office_country_id: new FormControl(null),
      // office_districts: new FormControl(null),
      // office_phone: new FormControl(null),
      // office_postal_code: new FormControl(null),
      // office_province_id: new FormControl(null),
      // office_sub_district: new FormControl(null),
      // office_village: new FormControl(null),
      // parent_name: new FormControl(null),
      // parent_type: new FormControl(null),
      // passport_expired_date: new FormControl(null),
      // passport_no: new FormControl(null),
      // phone_number: new FormControl(null),
      // place_of_birth: new FormControl(null),
      // postal_code: new FormControl(null),
      // province_id: new FormControl(null),
      // relationship_to_student: new FormControl(null),
      // religion_id: new FormControl(null),
      // salary_range: new FormControl(null),
      // student_id: new FormControl(null),
      // student_parent_id: new FormControl(null),
      // student_primary_contact: new FormControl(null),
      // sub_district: new FormControl(null),
      // user_uuid: new FormControl(null),
      // village: new FormControl(null),
    });
    this.studentSiblings = new FormGroup({
      // date_of_birth: new FormControl(null),
      // gender: new FormControl(null),
      // place_of_birth: new FormControl(null),
      // sibling_id: new FormControl(null),
      // sibling_name: new FormControl(null),
      // sibling_nis: new FormControl(null),
      // student_id: new FormControl(null),
      // year_level_id: new FormControl(null),
    });
    this.studentSchoolHistory = new FormGroup({
      // date_of_birth: new FormControl(null),
      // gender: new FormControl(null),
      // place_of_birth: new FormControl(null),
      // sibling_id: new FormControl(null),
      // sibling_name: new FormControl(null),
      // sibling_nis: new FormControl(null),
      // student_id: new FormControl(null),
      // year_level_id: new FormControl(null),
    });
  }

  ngOnInit() {
    this.initStudentProfile();
  }

  initStudentProfile() {
    if (this.student.student_parents && this.student.student_parents.length > 0) {
      for (let i = 0; i < this.student.student_parents.length; i++) {
        if (this.student.student_parents[i].parent_type === 'Mother') {
          this.studentParentMother = this.student.student_parents[i];
          this.validation.student_parent_mother = Object.keys(this.studentParentMother).length > 0 && Object.getPrototypeOf(this.studentParentMother) === Object.prototype;
        } else if (this.student.student_parents[i].parent_type === 'Father') {
          this.studentParentFather = this.student.student_parents[i];
          this.validation.student_parent_father = Object.keys(this.studentParentFather).length > 0 && Object.getPrototypeOf(this.studentParentFather) === Object.prototype;
        } else if (this.student.student_parents[i].parent_type === 'Guardian') {
          this.studentParentGuardian = this.student.student_parents[i];
          this.validation.student_parent_guardian = Object.keys(this.studentParentGuardian).length > 0 && Object.getPrototypeOf(this.studentParentGuardian) === Object.prototype;
        }
      }
    }

    this.studentSiblings = this.student.student_siblings || [];
    this.studentSchoolHistory = this.student.student_school_history || {};
    this.validation.school_history = Object.keys(this.studentSchoolHistory).length > 0 && Object.getPrototypeOf(this.studentSchoolHistory) === Object.prototype;
  }

  onEditStudent() {
    this.router.navigate([`../student-edit`], {relativeTo: this.route});
  }

  onNewParent() {
    this.router.navigate([`../parent-add`], {relativeTo: this.route});
  }

  onEditParent() {
    this.router.navigate([`../parent-edit`], {relativeTo: this.route});
  }

  onEditGuardian() {
    this.router.navigate([`../guardian-edit`], {relativeTo: this.route});
  }

  onEditSiblings() {
    this.router.navigate([`../sibling-edit`], {relativeTo: this.route});
  }

  onNewSiblings() {
    this.router.navigate([`../sibling-add`], {relativeTo: this.route});
  }

  onNewSchoolHistory() {
    this.router.navigate([`../school-history-add`], {relativeTo: this.route});
  }

  onEditSchoolHistory() {
    this.router.navigate([`../school-history-edit`], {relativeTo: this.route});
  }

  onDeleteSibling(item: any) {
    this.loading.delete = true;
    const data = {
      student_id: +item.student_id,
      sibling_id: +item.sibling_id,
      user_uuid_parent: item.user_uuid_parent,
    };

    this.studentService.studentSiblingDelete(data)
      .subscribe(response => {
        if (response.status) {
          let index: number;
          if (response.data.is_external) {
            index = this.studentSiblings.findIndex(i => +i.sibling_id === +response.data.sibling_id);
          } else {
            index = this.studentSiblings.findIndex(i => +i.student_id === +response.data.student_id);
          }

          if (index !== -1) {
            this.studentSiblings.splice(index, 1);
            this.toastr.success('Sibling has been deleted', 'Success');
          } else {
            this.toastr.danger(response.message, 'Error');
          }
          this.setPage(null, true);
        } else {
          this.error = response.message;
          this.toastr.danger(response.message);
        }
        this.loading.delete = false;
        this.ref.detectChanges();
      }, (error) => {
        this.toastr.danger(code.error.internal_server_error, 'Error');
        this.loading.delete = false;
        this.ref.detectChanges();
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
