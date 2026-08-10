import {Injectable} from '@angular/core';
import {from, Observable, of} from 'rxjs';
import {ApiModel} from '../data/api';
import 'rxjs/add/observable/of';
import {ApiService} from './api.service';
import {Student} from '../data/student';
import { ConfigService } from '../utils/config.service';
import { HttpClient } from '@angular/common/http';
import { AuthService } from './auth.service';
import { switchMap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class StudentDataService {

  private service = 'student-http';
  private urlTenantHostnameV1 = '/api/v2';

  constructor(
    private apiService: ApiService,
    private configService: ConfigService,
    private http: HttpClient,
    private authService: AuthService,
  ) {
  }

  studentSimpleExportExcel(params: any) {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + '/excel/sheet/student/simple', params, true, false, {
      responseType: 'blob',
    });
  }

  studentCompleteExportExcel(params: any) {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + '/excel/sheet/student/complete', params, true, false, {
      responseType: 'blob',
    });
  }

  get(param: any = null): Observable<ApiModel<Student[]>> {
    return of({
      data: [
        {
          student_id: 40505,
          student_name: 'name1',
          nis: '5400',
          active: true,
          gender: 'M',
          class_member_id: 92146,
          place_of_birth: 'Jakarta',
          date_of_birth: '2009-08-01',
          class_name: '6A',
          school_level_name: 'SD',
          year_level_name: 'VI',
          school_short_address: 'SD Strada Santo Petrus',
          academic_year: '2020-2021',
          period_id: 11,
          period_name: 'Genap',
          school_location_id: 45,
          school_level_id: 11,
          year_level_id: 18,
          pathway_id: 10,
          pathway_name: null,
          class_id: 2935,
          teacher_name: null,
          unpaid_school_fee: false,
          father_name: 'Calvin Kaensige',
          father_cellular_number: '081276381263',
          mother_name: 'Mother',
          mother_cellular_number: null,
          guardian_name: null,
          guardian_cellular_number: null,
        },
        {
          student_id: 98477,
          student_name: 'name2',
          nis: '4960',
          active: true,
          gender: 'M',
          class_member_id: 92146,
          place_of_birth: 'Jakarta',
          date_of_birth: '2009-08-01',
          class_name: '6A',
          school_level_name: 'SD',
          year_level_name: 'VI',
          school_short_address: 'SD Strada Santo Petrus',
          academic_year: '2020-2021',
          period_id: 11,
          period_name: 'Genap',
          school_location_id: 44,
          school_level_id: 11,
          year_level_id: 15,
          pathway_id: 10,
          pathway_name: null,
          class_id: 2935,
          teacher_name: null,
          unpaid_school_fee: false,
          father_name: 'hjgdakjsh asd',
          father_cellular_number: null,
          mother_name: 'asdasd as',
          mother_cellular_number: null,
          guardian_name: null,
          guardian_cellular_number: null,
        },
        {
          student_id: 40506,
          student_name: 'name3',
          nis: '5401',
          active: true,
          gender: 'M',
          class_member_id: 92146,
          place_of_birth: 'Jakarta',
          date_of_birth: '2009-08-01',
          class_name: '6A',
          school_level_name: 'SD',
          year_level_name: 'VI',
          school_short_address: 'SD Strada Santo Petrus',
          academic_year: '2020-2021',
          period_id: 11,
          period_name: 'Genap',
          school_location_id: 45,
          school_level_id: 11,
          year_level_id: 18,
          pathway_id: 10,
          pathway_name: null,
          class_id: 2935,
          teacher_name: null,
          unpaid_school_fee: false,
          father_name: 'asdsad wqe',
          father_cellular_number: null,
          mother_name: 'Mother',
          mother_cellular_number: null,
          guardian_name: null,
          guardian_cellular_number: null,
        },
        {
          student_id: 41645,
          student_name: 'name4',
          nis: '98178691',
          active: true,
          gender: 'M',
          class_member_id: 92146,
          place_of_birth: 'Jakarta',
          date_of_birth: '2009-08-01',
          class_name: '6A',
          school_level_name: 'SD',
          year_level_name: 'VI',
          school_short_address: 'SD Strada Santo Petrus',
          academic_year: '2020-2021',
          period_id: 11,
          period_name: 'Genap',
          school_location_id: 45,
          school_level_id: 11,
          year_level_id: 18,
          pathway_id: 10,
          pathway_name: null,
          class_id: 2935,
          teacher_name: null,
          unpaid_school_fee: false,
          father_name: 'father 3',
          father_cellular_number: null,
          mother_name: 'mother 2',
          mother_cellular_number: null,
          guardian_name: 'guardian 4',
          guardian_cellular_number: null,
        },
      ],
      message: 'success',
      meta: {
        page: {
          offset: 0,
          page_number: 0,
          size: 4,
          total_elements: 4,
        },
      },
      status: true,
      version: 'v1',
    });
  }

  getStudentList(params: any = null): Observable<ApiModel<Student[]>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + '/student', params);
  }

  getStudentEditList(params: any = null): Observable<ApiModel<Student[]>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + '/student-edit', params);
  }

  getStudentProfile(student_id: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + `/profile/${student_id}`);
  }

  studentProfileSave(data: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, this.urlTenantHostnameV1 + '/profile', data);
  }

  getById(id: number): Observable<ApiModel<any>> {
    return of({
      data: {
        student_id: 40505,
        religion_name: 'CHRISTIANITY',
        agama: 'KRISTEN',
        nationality_name: 'INDONESIAN',
        country_name: 'INDONESIA',
        province_name: '',
        class_name: '',
        school_level_name: 'Sekolah Dasar',
        year_level_name: 'VI',
        student_name: 'A\'aron Rafaelo Kaensige',
        student_nickname: 'A\'aron',
        nis: '5400',
        nis_school: '',
        nisn: '',
        admission_form_id: '',
        enrollment_status: 'NORMAL',
        enroll_school_level_id: 11,
        enroll_year_level_id: 18,
        enroll_school_location_id: 45,
        enroll_school_level_name: 'SD Strada Santo Petrus',
        enroll_year_level_name: 'VI',
        join_date_school: '2015-07-01',
        gender: 'M',
        religion_id: 13,
        place_of_birth: 'Jakarta',
        date_of_birth: '2009-08-01',
        nationality_id: 109,
        identification_number: '',
        passport_no: '',
        passport_expired_date: null,
        kitas_no: '',
        kitas_expired_date: null,
        most_used_lang: '',
        phone_number: '',
        cellular_number: '',
        email: 'a\'aron_rafaelokaensige@sokrates.co.id',
        alternative_email_address: '',
        address_line1: 'Jl. Ganggeng XII No. 79 TG Priok Jakarta Utara',
        address_line2: '',
        city: '',
        districts: '',
        sub_district: '',
        village: '',
        postal_code: '',
        province_id: 0,
        country_id: 109,
        mailing_address_line1: '',
        mailing_address_line2: '',
        mailing_city: '',
        mailing_postal_code: '',
        mailing_province_id: 0,
        mailing_province_name: '',
        mailing_country_id: 0,
        current_address_line1: '',
        current_city: '',
        current_districts: '',
        current_sub_district: '',
        current_village: '',
        mailing_districts: '',
        mailing_sub_district: '',
        mailing_village: '',
        current_postal_code: '',
        current_province_id: 0,
        current_province_name: '',
        current_country_id: 0,
        current_country_name: '',
        living_with: '',
        distance_to_school: '',
        transport_to_school: '',
        student_photo_pathfile: 'https://sokrates-multitenant-development-bucket.s3.amazonaws.com/pri/storage/zzzzzzzz-3fcd-4503-aacd-66b63e66eadd',
        set_mailing_address_line1: '',
        set_mailing_address_line2: '',
        child_status: '',
        active: true,
        active_status: 'ACTIVE',
        non_active_datetime: '2021-01-13 15:31:09',
        reason: '',
        school_name: '',
        school_location_name: '',
        created_at: '2020-09-11 09:44:36',
        updated_at: '2021-01-28 17:20:19',
        unpaid_school_fee: false,
        student_parents: [
          {
            student_parent_id: 64634,
            parent_type: 'Father',
            parent_name: 'Calvin Kaensige',
            religion_id: 13,
            gender: 'M',
            place_of_birth: 'Jakarta',
            date_of_birth: '2009-08-01',
            nationality_id: 109,
            identification_number: null,
            passport_no: null,
            passport_expired_date: null,
            kitas_no: null,
            kitas_expired_date: null,
            phone_number: null,
            cellular_number: null,
            email: null,
            address_line1: 'Jl. Ganggeng XII No. 79 TG Priok Jakarta Utara',
            address_line2: null,
            city: null,
            postal_code: null,
            province_id: null,
            country_id: 109,
            mailing_address_line1: '-',
            mailing_address_line2: null,
            last_education: null,
            mailing_city: null,
            mailing_postal_code: null,
            mailing_province_id: null,
            mailing_country_id: null,
            employment_company: null,
            job_title: null,
            salary_range: null,
            office_phone: null,
            office_fax: null,
            office_address_line1: null,
            office_address_line2: null,
            office_city: null,
            office_postal_code: null,
            office_province_id: null,
            office_country_id: null,
            student_primary_contact: 'Y',
            relationship_to_student: null,
            created_at: '2020-09-11 09:44:56',
            updated_at: '2021-01-13 15:31:51',
            deleted_at: null,
            user_id: 86706,
            student_id: 40505,
            districts: null,
            mailing_districts: null,
            office_districts: null,
            sub_district: null,
            mailing_sub_district: null,
            office_sub_district: null,
            village: null,
            mailing_village: null,
            office_village: null,
            user_uuid: '774b6cf2-f029-450c-836e-558800d89002',
            religion_name: 'CHRISTIANITY',
            agama: 'KRISTEN',
            country_name: 'INDONESIA',
            nationality_name: 'INDONESIAN',
            office_country_name: null,
            mailing_country_name: null,
            province_name: null,
            office_province_name: null,
          },
          {
            student_parent_id: 69496,
            parent_type: 'Mother',
            parent_name: 'Mother',
            religion_id: 15,
            gender: null,
            place_of_birth: 'JKT',
            date_of_birth: '2021-01-01',
            nationality_id: null,
            identification_number: null,
            passport_no: null,
            passport_expired_date: null,
            kitas_no: null,
            kitas_expired_date: null,
            phone_number: null,
            cellular_number: null,
            email: null,
            address_line1: null,
            address_line2: null,
            city: null,
            postal_code: null,
            province_id: null,
            country_id: null,
            mailing_address_line1: null,
            mailing_address_line2: null,
            last_education: null,
            mailing_city: null,
            mailing_postal_code: null,
            mailing_province_id: null,
            mailing_country_id: null,
            employment_company: null,
            job_title: null,
            salary_range: null,
            office_phone: null,
            office_fax: null,
            office_address_line1: null,
            office_address_line2: null,
            office_city: null,
            office_postal_code: null,
            office_province_id: null,
            office_country_id: null,
            student_primary_contact: null,
            relationship_to_student: null,
            created_at: '2021-01-13 15:32:06',
            updated_at: '2021-01-13 15:32:06',
            deleted_at: null,
            user_id: 86706,
            student_id: 40505,
            districts: null,
            mailing_districts: null,
            office_districts: null,
            sub_district: null,
            mailing_sub_district: null,
            office_sub_district: null,
            village: null,
            mailing_village: null,
            office_village: null,
            user_uuid: '774b6cf2-f029-450c-836e-558800d89002',
            religion_name: 'CATHOLICISM',
            agama: 'KATOLIK',
            country_name: null,
            nationality_name: null,
            office_country_name: null,
            mailing_country_name: null,
            province_name: null,
            office_province_name: null,
          },
          {
            student_parent_id: 69509,
            parent_type: 'Guardian',
            parent_name: 'asd',
            religion_id: null,
            gender: 'M',
            place_of_birth: null,
            date_of_birth: null,
            nationality_id: null,
            identification_number: null,
            passport_no: null,
            passport_expired_date: null,
            kitas_no: null,
            kitas_expired_date: null,
            phone_number: null,
            cellular_number: null,
            email: null,
            address_line1: null,
            address_line2: null,
            city: null,
            postal_code: null,
            province_id: null,
            country_id: null,
            mailing_address_line1: null,
            mailing_address_line2: null,
            last_education: null,
            mailing_city: null,
            mailing_postal_code: null,
            mailing_province_id: null,
            mailing_country_id: null,
            employment_company: null,
            job_title: null,
            salary_range: null,
            office_phone: null,
            office_fax: null,
            office_address_line1: null,
            office_address_line2: null,
            office_city: null,
            office_postal_code: null,
            office_province_id: null,
            office_country_id: null,
            student_primary_contact: null,
            relationship_to_student: null,
            created_at: '2021-02-05 12:44:41',
            updated_at: '2021-02-05 12:44:41',
            deleted_at: null,
            user_id: 86706,
            student_id: 40505,
            districts: null,
            mailing_districts: null,
            office_districts: null,
            sub_district: null,
            mailing_sub_district: null,
            office_sub_district: null,
            village: null,
            mailing_village: null,
            office_village: null,
            user_uuid: '774b6cf2-f029-450c-836e-558800d89002',
            religion_name: null,
            agama: null,
            country_name: null,
            nationality_name: null,
            office_country_name: null,
            mailing_country_name: null,
            province_name: null,
            office_province_name: null,
          },
        ],
        student_siblings: [
          {
            student_parent_relation_id: 693,
            student_name: 'Victoria Nathanya Putri Simanjuntak',
            nis: '193016',
            student_id: 359,
            gender: 'F',
            date_of_birth: '2007-03-06',
            place_of_birth: 'Jakarta',
            year_level_id: 20,
            year_level_name: 'VIII',
          },
        ],
        student_profile: {
          student_profile_id: 0,
          student_id: 0,
          first_language: '',
          other_language: '',
          child_interest: '',
          child_best_at: '',
          child_achievements: '',
          child_needs: '',
          child_past: '',
          concerns_academics: '',
          concerns_speech: '',
          concerns_motor_skills: '',
          concerns_social_skills: '',
          concerns_medical: '',
          concerns_food_restrictions: '',
          concerns_self_help: '',
          suggestions: '',
          questions_programme: '',
          other_information: '',
          assist_areas: '',
          completed_by: '',
          completed_at: '',
        },
        student_school_history: [],
        student_medical_record: {
          student_id: 0,
          student_medical_record_id: 0,
          student_blood_type: '',
          student_has_limited_physical_activity: '',
          desc_has_limited_physical_activity: '',
          student_has_special_equipment_needs: '',
          desc_has_special_equipment_needs: '',
          student_has_sensitive: '',
          desc_has_sensitive: '',
          student_has_regular_consumption: '',
          desc_has_regular_consumption: '',
          student_has_related_surgeries: '',
          desc_has_related_surgeries: '',
          student_has_other_concern: '',
          desc_has_other_concern: '',
          created_at: null,
          updated_at: null,
        },
        student_achievement: [
          {
            achievement_year: 'year 1',
            achievement_category_name: 'category 1',
            achievement_event_name: 'event 1',
            description: 'desc 1',
          },
          {
            achievement_year: 'year 2',
            achievement_category_name: 'category 2',
            achievement_event_name: 'event 2',
            description: 'desc 2',
          },
          {
            achievement_year: 'year 3',
            achievement_category_name: 'category 3',
            achievement_event_name: 'event 4',
            description: 'desc 3',
          },
        ],
        student_medical_visit_record: [
          {
            student_medical_visit_record_id: 9782,
            student_id: 40505,
            visit_date: '2021-02-19',
            history: 'ASD',
            diagnosis: 'ASD',
            treatment: 'ASD',
            height: 342,
            weight: 123,
            blood_pressure: '435',
          },
        ],
        student_additional_data: [
          {
            additional_desc: 'Anak Kandung',
            additional_category_id: 11,
            category_desc: 'Status dalam keluarga',
          },
          {
            additional_desc: '3',
            additional_category_id: 10,
            category_desc: 'Anak ke',
          },
          {
            additional_desc: 'SMP Strada Bhakti Wiyata',
            additional_category_id: 12,
            category_desc: 'Sekolah asal',
          },
          {
            additional_desc: '16 Juli 2018',
            additional_category_id: 13,
            category_desc: 'Diterima di sekolah ini tahun',
          },
          {
            additional_desc: 'X (Sepuluh)',
            additional_category_id: 14,
            category_desc: 'Diterima di sekolah ini kelas',
          },
        ],
      },
      message: 'success',
      meta: {
        page: {
          offset: 0,
          page_number: 0,
          size: 1,
          total_elements: 1,
        },
      },
      status: true,
      version: 'v1',
    });
  }

  updateStudent(id: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, this.urlTenantHostnameV1 + `/profile/${id}`, data);
  }

  createStudentParents(id: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, this.urlTenantHostnameV1 + `/profile/${id}/parents`, data);
  }

  updateStudentParents(id: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, this.urlTenantHostnameV1 + `/profile/${id}/parents`, data);
  }

  updateStudentSiblings(id: number, studentSibling: any) {
    return null;
  }

  addStudent(student: any) {
    return this.apiService.put(this.service, this.urlTenantHostnameV1 + '/student', student);
  }

  getStudentReportCard(param) {
    return of({
      data: {
        student: {
          student_id: 7812,
          nis: '181910011',
          student_name: 'Benedicta Chrisan Widayu',
        },
        class: {
          class_id: 2120,
          class_name: 'XII IPS 1',
          academic_calendar_id: 1102,
          academic_year: '2020-2021',
          period_id: 11,
          school_level_relation_id: 96,
          school_location_id: 29,
          school_location_name: 'SMA Strada Bhakti Wiyata',
          school_level_id: 13,
          school_level_name: 'SMA',
          year_level_id: 24,
          year_level_name: 'XII',
          pathway_id: 11,
          pathway_name: 'IPS',
        },
        report: [
          {
            module_name: 'Student Report Card Mid',
            period_setup_settings_id: 3619,
            academic_calendar_id: 1102,
            period_setup_id: 10,
            start_date: '2021-02-23 07:00:00',
            end_date: '2021-03-31 23:59:00',
            created_at: '2021-02-23T02:06:22.000000Z',
            updated_at: '2021-02-23T02:44:08.000000Z',
            deleted_at: null,
            status: true,
            shortname: 'MID',
          },
          {
            module_name: 'Student Report Card Period',
            period_setup_settings_id: 3622,
            academic_calendar_id: 1102,
            period_setup_id: 11,
            start_date: '2021-02-23 07:00:00',
            end_date: '2021-03-31 23:59:00',
            created_at: '2021-02-23T02:07:02.000000Z',
            updated_at: '2021-02-23T02:44:45.000000Z',
            deleted_at: null,
            status: true,
            shortname: 'PERIOD',
          },
        ],
      },
      message: 'success',
      meta: {
        page: {
          offset: 0,
          page_number: 0,
          size: 1,
          total_elements: 1,
        },
      },
      status: true,
      version: 'v1',
    });
  }

  getMaximumData(param: any): Observable<any> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/maximum-data', param);
  }

  getMaximumDataMonolith(param: { all: boolean, data: 'nis' | 'username', school_location_ids: number[] }): Observable<any> {
    // return this.apiService.postMonolith('customer/users/maximum', param);
    const url = this.configService.getConfig('client.url').concat(`/customer/users/maximum`);
    // return this.http.post<any>(url, param, this.authService.httpOptionWithTokenMonolith());
    return from(this.authService.httpOptionWithTokenMonolith())
      .pipe(
        switchMap(options => this.http.post<any>(url, param, options)),
      );
  }

  getStudentGeneratedData(param: any): Observable<any> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/student-tenant-setting', param);
  }

  uploadStudentModal(data: any): Observable<any> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/upload-student', data);
  }

  blockOrUnblockStudents(data: any[]): Observable<any> {
    return this.apiService.patch(this.service, this.urlTenantHostnameV1 + '/student/block-or-unblocks', data);
  }

  myStudents(params: any = null): Observable<ApiModel<Array<Student>>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + '/my-students', params);
  }

  getMyProfile(): Observable<ApiModel<Array<Student>>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + `/my-profile`);
  }

  studentGuardianDetail(student_id: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + `/profile/${student_id}/guardian`);
  }

  studentGuardianUpdate(student_id: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, this.urlTenantHostnameV1 + `/profile/${student_id}/guardian`, data);
  }

  studentMedicalRecordDetail(student_id: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + `/profile/${student_id}/medical-record`);
  }

  studentMedicalRecordVisitDetail(student_id: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + `/profile/${student_id}/medical-record-visit`);
  }

  studentMedicalRecordVisitCreate(data: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, this.urlTenantHostnameV1 + '/profile/medical-record-visit', data);
  }

  studentMedicalRecordUpdate(student_id: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, this.urlTenantHostnameV1 + `/profile/${student_id}/medical-record`, data);
  }

  studentSiblingCreate(data: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, this.urlTenantHostnameV1 + '/profile/sibling', data);
  }

  studentSiblingDetail(student_id: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + `/profile/${student_id}/sibling`);
  }

  studentSiblingUpdate(student_id: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, this.urlTenantHostnameV1 + `/profile/${student_id}/sibling`, data);
  }

  studentSiblingDelete(data: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + `/profile/sibling`, data);
  }

  studentSchoolHistoryDetail(student_id: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + `/profile/${student_id}/school-history`);
  }

  studentSchoolHistoryCreate(data: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, this.urlTenantHostnameV1 + '/profile/school-history', data);
  }

  studentSchoolHistoryUpdate(student_id: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, this.urlTenantHostnameV1 + `/profile/${student_id}/school-history`, data);
  }

  photoUploadPreview(data: any): Observable<ApiModel<Array<any>>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/photo/upload/preview', data);
  }

  photoUploadSubmit(data: any): Observable<ApiModel<Array<any>>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/photo/upload/submit', data);
  }
}
