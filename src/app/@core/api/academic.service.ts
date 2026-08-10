import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { ConfigService } from '../utils/config.service';
import { AcademicData } from '../data/academic-data';
import { ApiModel } from '../data/api';
import { LocalStorageService } from '../utils/local-storage.service';
import { ApiService } from './api.service';
import { SchoolLevelModel } from '../data/school-level';
import { MasterSubjectModel } from '../data/master-subjects';
import { ClassModel } from '../data/classes';
import { AcademicYearModel } from '../data/academic-year';
import { YearLevelModel } from '../data/year-level';
import { PathwayModel } from '../data/pathway';
import { PeriodGroupModel } from '../data/period-group';
import { SchoolModel } from '../data/school';
import { YearLevelGroupModel } from '../data/year-level-group';
import { SchoolLocationModel } from '../data/school-location';
import {TeacherSubjectModel} from '../data/teacher-subject';
import {PeriodModel} from '../data/period';
import {SchoolSettingSubjectsModel} from '../data/school-setting-subjects';
import {SchoolSettingSubjectDetailModel} from '../data/school-setting-subject-detail';
import { MasterDataCacheService } from './master-data-cache.service';

@Injectable({
  providedIn: 'root',
})
export class AcademicService {

  private service = 'academic-http';

  private basePathAPI = '/api/v2';
  private basePathAuthless = '/authless/v2';

  constructor(
    private http: HttpClient,
    private router: Router,
    private configService: ConfigService,
    private localStorageService: LocalStorageService,
    private apiService: ApiService,
    private masterDataCacheService: MasterDataCacheService,
  ) {}

  // SCHOOL
    // MASTER
      // PATHWAY
      schoolMasterGetPathwayList(params: any, real: boolean = false): Observable<ApiModel<PathwayModel[]>> {
        return this.apiService.get(this.service, `${this.basePathAPI}/master/pathways`, params, true, real);
      }
      schoolMasterGetPathwayDetail(id: number): Observable<ApiModel<PathwayModel>> {
        return this.apiService.get(this.service, `${this.basePathAPI}/master/pathways/${id}`);
      }
      schoolMasterUpdatePathway(id: number, data: PathwayModel): Observable<ApiModel<PathwayModel>> {
        return this.apiService.patch(this.service, `${this.basePathAPI}/master/pathways/${id}`, data);
      }
      schoolMasterCreatePathway(data: PathwayModel): Observable<ApiModel<PathwayModel>> {
        return this.apiService.put(this.service, `${this.basePathAPI}/master/pathways`, data);
      }
      schoolMasterDeletePathway(id: number): Observable<ApiModel<PathwayModel>> {
        return this.apiService.delete(this.service, `${this.basePathAPI}/master/pathways/${id}`);
      }

      // PERIOD
      schoolMasterGetPeriodList(params: any, real: boolean = false): Observable<ApiModel<PeriodModel[]>> {
        return this.apiService.get(this.service, `${this.basePathAPI}/master/periods`, params, true, real);
      }
      schoolMasterGetPeriodDetail(id: number): Observable<ApiModel<PeriodModel>> {
        return this.apiService.get(this.service, `${this.basePathAPI}/master/periods/${id}`);
      }
      schoolMasterUpdatePeriod(id: number, data: PeriodModel): Observable<ApiModel<PeriodModel>> {
        return this.apiService.patch(this.service, `${this.basePathAPI}/master/periods/${id}`, data);
      }
      schoolMasterCreatePeriod(data: PeriodModel): Observable<ApiModel<PeriodModel>> {
        return this.apiService.put(this.service, `${this.basePathAPI}/master/periods`, data);
      }
      schoolMasterDeletePeriod(id: number): Observable<ApiModel<PeriodModel>> {
    return this.apiService.delete(this.service, `${this.basePathAPI}/master/periods/${id}`);
  }

      // SCHOOL LEVEL
      masterSchoolLevelList(params: any, real: boolean = false): Observable<ApiModel<SchoolLevelModel[]>> {
        return this.apiService.get(this.service, `${this.basePathAPI}/master/school-levels`, params, true, real);
      }
      masterSchoolLevelDetail(id: number): Observable<ApiModel<SchoolLevelModel>> {
        return this.apiService.get(this.service, `${this.basePathAPI}/master/school-levels/${id}`);
      }
      masterSchoolLevelCreate(data: SchoolLevelModel): Observable<ApiModel<SchoolLevelModel>> {
        return this.apiService.put(this.service, `${this.basePathAPI}/master/school-levels`, data);
      }
      masterSchoolLevelUpdate(id: number, data: SchoolLevelModel): Observable<ApiModel<SchoolLevelModel>> {
        return this.apiService.patch(this.service, `${this.basePathAPI}/master/school-levels/${id}`, data);
      }
      masterSchoolLevelDelete(id: number): Observable<ApiModel<SchoolLevelModel>> {
    return this.apiService.delete(this.service, `${this.basePathAPI}/master/school-levels/${id}`);
  }

      // SUBJECT
      schoolMasterSubjectCreate(data: any): Observable<ApiModel<any>> {
        return this.apiService.put(this.service, `${this.basePathAPI}/master/subjects`, data);
      }
      schoolMasterSubjectDetail(id: number): Observable<ApiModel<any>> {
        return this.apiService.get(this.service, `${this.basePathAPI}/master/subjects/${id}`);
      }
      schoolMasterSubjectUpdate(id: number, data: any): Observable<ApiModel<any>> {
        return this.apiService.patch(this.service, `${this.basePathAPI}/master/subjects/${id}`, data);
      }
      schoolMasterSubjectList(params, real: boolean = false): Observable<ApiModel<any>> {
        return this.apiService.get(this.service, `${this.basePathAPI}/master/subjects`, params, true, real);
      }
      schoolMasterSubjectCheck(id: number): Observable<ApiModel<any>> {
        return this.apiService.get(this.service, `${this.basePathAPI}/master/subjects/${id}/check`);
      }
      schoolMasterSubjectDelete(id: number): Observable<ApiModel<any>> {
        return this.apiService.delete(this.service, `${this.basePathAPI}/master/subjects/${id}`);
      }

      // YEAR LEVEL
      masterYearLevelList(params: any, real: boolean = false): Observable<ApiModel<YearLevelModel[]>> {
        return this.apiService.get(this.service, `${this.basePathAPI}/master/year-levels`, params, true, real);
      }
      masterYearLevelDetail(id: number): Observable<ApiModel<YearLevelModel>> {
        return this.apiService.get(this.service, `${this.basePathAPI}/master/year-levels/${id}`);
      }
      masterYearLevelCreate(data: YearLevelModel): Observable<ApiModel<YearLevelModel>> {
        return this.apiService.put(this.service, `${this.basePathAPI}/master/year-levels`, data);
      }
      masterYearLevelUpdate(id: number, data: YearLevelModel): Observable<ApiModel<YearLevelModel>> {
        return this.apiService.patch(this.service, `${this.basePathAPI}/master/year-levels/${id}`, data);
      }
      masterYearLevelDelete(id: number): Observable<ApiModel<YearLevelModel>> {
        return this.apiService.delete(this.service, `${this.basePathAPI}/master/year-levels/${id}`);
      }


    // SCHOOL-MAPPING
    getAcademicData(params: any): Observable<ApiModel<AcademicData[]>> {
      return this.apiService.get(this.service, `${this.basePathAPI}/school-mappings`, params);
    }
    getAcademicDataDetail(params: any): Observable<ApiModel<any>> {
      return this.apiService.get(this.service, `${this.basePathAPI}/school-mappings/${params}`, params);
    }
    saveAcademicData(academicData: any): Observable<ApiModel<AcademicData>> {
      return this.apiService.put(this.service, `${this.basePathAPI}/school-mappings`, academicData);
    }
    academicDataExportExcel(params: any) {
      return this.apiService.get(this.service, `${this.basePathAPI}/school-mappings/excel`, params, true, false, {
        responseType: 'blob',
      });
    }
    updateAcademicData(params: any): Observable<ApiModel<any>> {
      return this.apiService.patch(this.service, `${this.basePathAPI}/school-mappings`, params);
    }
    deleteAcademicData(params: any): Observable<ApiModel<any>> {
      return this.apiService.delete(this.service, `${this.basePathAPI}/school-mappings/${params.id}/${params.name}`);
    }
    deleteAcademicDataBySchoolId(schoolId: number): Observable<ApiModel<any>> {
      return this.apiService.delete(this.service, `${this.basePathAPI}/school-mappings/${schoolId}`);
    }

    // SCHOOL-SETTING
      // ACADEMIC-CALENDAR
      getAcademicCalendarList(param: Object): Observable<ApiModel<any>> {
        return this.apiService.get(this.service, `${this.basePathAPI}/academic-calendars`, param);
      }
      checkAcademicCalendar(params: any): Observable<ApiModel<any>> {
        return this.apiService.post(this.service, `${this.basePathAPI}/academic-calendars/check`, params);
      }
      academicCalendarExportExcel(params: any) {
        return this.apiService.get(this.service, `${this.basePathAPI}/academic-calendars/excel`, params, true, false, {
          responseType: 'blob',
        });
      }
      getAcademicYears(): Observable<ApiModel<AcademicYearModel[]>> {
        return this.masterDataCacheService.getCachedData(
          'academic_years',
          () => this.apiService.get(this.service, `${this.basePathAPI}/academic-calendars/select`),
        );
      }
      getCurrentAcademicYear(): Observable<ApiModel<AcademicYearModel>> {
        return this.masterDataCacheService.getCachedData(
          'academic_current_year',
          () => this.apiService.get(this.service, `${this.basePathAPI}/academic-calendars/current`),
        );
      }
      saveAcademicCalendar(data: any): Observable<ApiModel<any>> {
        return this.apiService.post(this.service, `${this.basePathAPI}/academic-calendars`, data);
      }
      getAcademicCalendarDetail(params: any): Observable<ApiModel<any>> {
        return this.apiService.get(this.service, `${this.basePathAPI}/academic-calendars/${params}`);
      }
      updateAcademicCalendar(data: any): Observable<ApiModel<any>> {
        return this.apiService.patch(this.service, `${this.basePathAPI}/academic-calendars`, data);
      }
      deleteAcademicCalendar(academicCalendarId: number): Observable<ApiModel<any>> {
        return this.apiService.delete(this.service, `${this.basePathAPI}/academic-calendars/${academicCalendarId}`);
      }


      // SUBJECT
      schoolSettingSubjectExportExcel(params: any) {
        return this.apiService.get(this.service, `${this.basePathAPI}/subjects/excel`, params, true, false, {
          responseType: 'blob',
        });
      }
      schoolSettingSubjectList(params: any, real: boolean = false): Observable<ApiModel<SchoolSettingSubjectsModel[]>> {
        return this.apiService.get(this.service, `${this.basePathAPI}/subjects`, params, true);
      }
      schoolSettingSubjectSave(data: any): Observable<ApiModel<any>> {
        return this.apiService.put(this.service, `${this.basePathAPI}/subjects`, data);
      }
      schoolSettingSubjectAddFromExisting(data: any): Observable<ApiModel<any>> {
        return this.apiService.put(this.service, `${this.basePathAPI}/subjects/existing`, data);
      }
      schoolSettingSubjectDetail(subject_id: number): Observable<ApiModel<SchoolSettingSubjectDetailModel>> {
        return this.apiService.get(this.service, `${this.basePathAPI}/subjects/${subject_id}`);
      }
      schoolSettingSubjectUpdate(subject_id: number, data: any): Observable<ApiModel<any>> {
        return this.apiService.patch(this.service, `${this.basePathAPI}/subjects/${subject_id}`, data);
      }
      schoolSettingSubjectDelete(subject_id: number): Observable<ApiModel<any>> {
        return this.apiService.delete(this.service, `${this.basePathAPI}/subjects/${subject_id}`);
      }

  // SCHOOL-SCHEDULING
    // CLASS-ALLOCATION
    getFilteredClassesPaged(param: Object): Observable<ApiModel<ClassModel[]>> {
      return this.apiService.get(this.service, `${this.basePathAPI}/classes`, param);
    }
    getClasses(params: Object): Observable<ApiModel<ClassModel[]>> {
      return this.apiService.get(this.service, `${this.basePathAPI}/classes`, params);
    }
    generateStudents(param: Object): Observable<ApiModel<any>> {
      return this.apiService.post(this.service, `${this.basePathAPI}/classes/generate-students`, param);
    }
    saveClass(data: any): Observable<ApiModel<any>> {
      return this.apiService.put(this.service, `${this.basePathAPI}/classes`, data);
    }
    updateClass(data: any, id: number): Observable<ApiModel<any>> {
      return this.apiService.patch(this.service, `${this.basePathAPI}/classes/${id}`, data);
    }
    deleteClass(id: number): Observable<ApiModel<ClassModel>> {
      return this.apiService.delete(this.service, `${this.basePathAPI}/classes/${id}`);
    }
    classAllocationExportExcel(params: any) {
      return this.apiService.get(this.service, `${this.basePathAPI}/classes/excel`, params, true, false, {
        responseType: 'blob',
      });
    }
    getClassAllocationDetail(classId: number) {
      return this.apiService.get(this.service, `${this.basePathAPI}/classes/${classId}`);
    }
    classMigrate(data: any): Observable<ApiModel<any>> {
      return this.apiService.post(this.service, `${this.basePathAPI}/classes/classes/migrate`, data);
    }

    // SPECIAL-SUBJECT-ALLOCATION
    getSpecialSubjectAllocationListFiltered(params: any, real: boolean = false): Observable<ApiModel<any>> {
      return this.apiService.get(this.service, `${this.basePathAPI}/special-subject-allocations/filtered`, params, true);
    }
    getSpecialSubjectAllocationDetail(params: any): Observable<ApiModel<any>> {
      return this.apiService.get(this.service, `${this.basePathAPI}/special-subject-allocations/${params.staff_id}/${params.subject_id}/${params.class_name}`);
    }
    getSpecialSubjectAllocationOptionList(params: any): Observable<ApiModel<any>> {
      return this.apiService.get(this.service, `${this.basePathAPI}/special-subject-allocations/select`, params);
    }
    createSpecialSubjectAllocation(data: any): Observable<ApiModel<any>> {
      return this.apiService.put(this.service, `${this.basePathAPI}/special-subject-allocations`, data);
    }
    createExistingSpecialSubjectAllocation(data: any): Observable<ApiModel<any>> {
      return this.apiService.put(this.service, `${this.basePathAPI}/special-subject-allocations/existing`, data);
    }
    specialSubjectExportExcel(params: any) {
      return this.apiService.get(this.service, `${this.basePathAPI}/special-subject-allocations/excel`, params, true, false, {
        responseType: 'blob',
      });
    }
    updateSpecialSubjectAllocation(data: any, params): Observable<ApiModel<any>> {
      return this.apiService.patch(this.service, `${this.basePathAPI}/special-subject-allocations/${params.staff_id}/${params.subject_id}/${params.class_name}`, data);
    }
    deleteSpecialSubjectAllocation(data: any): Observable<ApiModel<any>> {
      return this.apiService.delete(this.service, `${this.basePathAPI}/special-subject-allocations/${data.staff_id}/${data.subject_id}/${data.class_name}`);
    }
    generateStudentsForSpecialSubjectAllocation(data: any): Observable<ApiModel<any>> {
      return this.apiService.post(this.service, `${this.basePathAPI}/special-subject-allocations/generate`, data);
    }

    // TEACHER-SUBJECT
    teacherSubjectList(params: Object): Observable<ApiModel<TeacherSubjectModel[]>> {
      return this.apiService.post(this.service, `${this.basePathAPI}/teacher-subjects`, params);
    }
    teacherSubjectDetail(teacher_subject_id: number): Observable<ApiModel<TeacherSubjectModel>> {
      return this.apiService.get(this.service, `${this.basePathAPI}/teacher-subjects/${teacher_subject_id}`);
    }
    teacherSubjectCreate(data: any): Observable<ApiModel<TeacherSubjectModel>> {
      return this.apiService.put(this.service, `${this.basePathAPI}/teacher-subjects`, data);
    }
    teacherSubjectCreateExisting(data: TeacherSubjectModel): Observable<ApiModel<TeacherSubjectModel>> {
      return this.apiService.put(this.service, `${this.basePathAPI}/teacher-subjects/existing`, data);
    }
    teacherSubjectUpdate(teacher_subject_id: number, data: TeacherSubjectModel): Observable<ApiModel<TeacherSubjectModel>> {
      return this.apiService.patch(this.service, `${this.basePathAPI}/teacher-subjects/${teacher_subject_id}`, data);
    }
    teacherSubjectDelete(teacher_subject_id: number): Observable<ApiModel<TeacherSubjectModel>> {
      return this.apiService.delete(this.service, `${this.basePathAPI}/teacher-subjects/${teacher_subject_id}`);
    }
    teacherSubjectExportExcel(params: any) {
      return this.apiService.post(this.service, `${this.basePathAPI}/teacher-subjects/excel`, params, true, false, {
        responseType: 'blob',
      });
    }
    filteredTeacherSelectOption(params: any): Observable<ApiModel<TeacherSubjectModel[]>> {
      return this.apiService.get(this.service, `${this.basePathAPI}/teacher-subjects/select/filtered`, params);
    }
    teacherSelectOption(params: any): Observable<ApiModel<TeacherSubjectModel[]>> {
      return this.apiService.get(this.service, `${this.basePathAPI}/teacher-subjects/select`, params);
    }

  // AUTHLESS
  getAuthlessFilteredSchoolLevelAndLocations(params: any): Observable<any> {
    const url = this.configService.getApiUrl(this.service, `${this.basePathAuthless}/school-level-relations/internal/filtered`);
    return this.http.post<any>(url, params);
  }

  // UTILITIES
    // ACADEMIC
      // CLASS
      selectClass(params: any): Observable<ApiModel<ClassModel[]>> {
        return this.apiService.get(this.service, `${this.basePathAPI}/classes/select`, params);
      }
      classGetStudents(classId: number): Observable<ApiModel<any>> {
        return this.apiService.get(this.service, `${this.basePathAPI}/classes/${classId}/students`);
      }
      classesGetStudents(classIds: any): Observable<ApiModel<any>> {
        return this.apiService.post(this.service, `${this.basePathAPI}/classes/students`, classIds);
      }
      getStudentClassMember(id: number): Observable<ApiModel<any[]>> { // redundant dengan classGetStudents
        return this.apiService.get(this.service, `${this.basePathAPI}/classes/${id}/students`);
      }
      classNameCheck(data): Observable<ApiModel<any>> {
        return this.apiService.post(this.service, `${this.basePathAPI}/classes/name/check`, data);
      }
      getClassSelectOptions(data: any): Observable<ApiModel<any>> { // route backendnya gaada
        return this.apiService.post(this.service, `${this.basePathAPI}/classes/select-option-students`, data);
      }

      // SUBJECT
      checkSubject(params: any): Observable<ApiModel<any>> {
        return this.apiService.post(this.service, `${this.basePathAPI}/subjects/check`, params);
      }
      subjectSelectOption(params: Object): Observable<ApiModel<TeacherSubjectModel[]>> {
        return this.apiService.get(this.service, `${this.basePathAPI}/subjects/select`, params);
      }
      schoolSettingMasterSubjectsList(): Observable<ApiModel<MasterSubjectModel[]>> {
        return this.apiService.get(this.service, `${this.basePathAPI}/subjects/master/select`);
      }
      // redundant dengan schoolSettingMasterSubjectsList
      getFilteredMasterSubjects(param: Object): Observable<ApiModel<MasterSubjectModel[]>> {
        return this.apiService.get(this.service, `${this.basePathAPI}/subjects/master/select`, param);
      }

      // PATHWAY
      getPathways(): Observable<ApiModel<PathwayModel[]>> {
        return this.apiService.get(this.service, `${this.basePathAPI}/pathways`);
      }
      getPathwaysFiltered(params: any): Observable<ApiModel<PathwayModel[]>> {
        return this.apiService.get(this.service, `${this.basePathAPI}/pathways/filtered`, params);
      }
      getFilteredPathways(params: any): Observable<ApiModel<any>> { // redundant dengan getPathwaysFiltered
        return this.apiService.get(this.service, `${this.basePathAPI}/pathways/filtered`, params);
      }

      // PERIOD
      getPeriodByAcademicYear(params: Object): Observable<ApiModel<TeacherSubjectModel[]>> {
        return this.apiService.post(this.service, `${this.basePathAPI}/periods/filtered`, params);
      }
      getPeriodGroups(): Observable<ApiModel<PeriodGroupModel[]>> {
        return this.apiService.get(this.service, `${this.basePathAPI}/periods/groups`);
      }

      // SCHOOL
      getFilteredSchools(params: any): Observable<ApiModel<SchoolLevelModel[]>> {
        return this.apiService.post(this.service, `${this.basePathAPI}/schools`, params);
      }

      // SCHOOL LEVEL
      getAllSchoolLevels(params: any): Observable<ApiModel<SchoolLevelModel[]>> {
        return this.apiService.get(this.service, `${this.basePathAPI}/school-levels/all`, params);
      }
      getFilteredSchoolLevels(params: any): Observable<ApiModel<SchoolLevelModel[]>> {
        return this.apiService.post(this.service, `${this.basePathAPI}/school-levels`, params);
      }

      // SCHOOL LOCATION
      getFilteredSchoolLevelRelations(): Observable<ApiModel<Array<any>>> {
        return this.apiService.get(this.service, `${this.basePathAPI}/school-level-relations/select`);
      }
      getSchoolLocations(params: Object): Observable<ApiModel<SchoolLocationModel[]>> {
        return this.apiService.get(this.service, `${this.basePathAPI}/school-locations`, params);
      }

      // SCHOOL LEVEL RELATION
      getFilteredSchoolLevelAndLocations(param: Object): Observable<ApiModel<SchoolModel[]>> {
        return this.apiService.post(this.service, `${this.basePathAPI}/school-level-relations/locations`, param);
      }

      // YEAR LEVEL
      getFilteredRelationsYearLevels(param: Object): Observable<ApiModel<YearLevelModel[] | YearLevelGroupModel[]>> {
        return this.apiService.post(this.service, `${this.basePathAPI}/year-levels/filtered-relations`, param);
      }
      getFirstYearLevelOrderNumbers(params: any): Observable<ApiModel<any>> {
        return this.apiService.get(this.service, `${this.basePathAPI}/year-levels/ordered`, params);
      }
      getYearLevels(): Observable<ApiModel<YearLevelModel[]>> {
        return this.apiService.get(this.service, `${this.basePathAPI}/year-levels`);
      }
      getFilteredYearLevels(param: Object): Observable<ApiModel<YearLevelModel[] | YearLevelGroupModel[]>> {
        return this.apiService.post(this.service, `${this.basePathAPI}/year-levels/filtered`, param);
      }

  // ADMISSION
    getAdmissionRegistrationSchools(): Observable<ApiModel<any>> {
      return this.apiService.get(this.service, `${this.basePathAPI}/admissions/school-level-relations/filtered`);
    }
    admissionSchoolDestinations(): Observable<ApiModel<any>> {
      return this.apiService.get(this.service, `${this.basePathAPI}/admissions/school-level-relations/destinations`);
    }

    // ATTENDANCE
    getCurrentDayAcademicYear(): Observable<ApiModel<AcademicYearModel>> {
      return this.apiService.get(this.service, `${this.basePathAPI}/attendances/current`);
    }
    subjectSelectAttendanceSession(params: Object): Observable<ApiModel<any>> {
      return this.apiService.get(this.service, `${this.basePathAPI}/attendances/subjects/attendance-sessions`, params);
    }
    classSelectAttendanceSession(params: Object): Observable<ApiModel<any>> {
      return this.apiService.get(this.service, `${this.basePathAPI}/attendances/classes/attendance-sessions/select`, params);
    }
    academicStartEndDate(params: any): Observable<ApiModel<any>> {
      return this.apiService.get(this.service, `${this.basePathAPI}/attendances/date`, params);
    }
    academicCalendarManagementReportAttendanceSummary(classId: number) {
      return this.apiService.get(this.service, `${this.basePathAPI}/attendances/${classId}`);
    }

    // EXCUL
    selectClassMasterExcul(params: Object): Observable<ApiModel<ClassModel[]>> {
      return this.apiService.get(this.service, `${this.basePathAPI}/exculs/classes`, params);
    }
    getExculParticipants(params: any): Observable<ApiModel<any>> {
      return this.apiService.get(this.service, `${this.basePathAPI}/exculs/classes/participants`, params);
    }

    // MANAGEMENT
    getTotalStudents(params: any, real: boolean = false): Observable<ApiModel<any>> {
      return this.apiService.get(this.service, `${this.basePathAPI}/managements/total-students`, params, true, real);
    }

    exportTotalStudents(params: any, real: boolean = false) {
      return this.apiService.get(this.service, `${this.basePathAPI}/managements/total-students/excel`, params, true, false, {
        responseType: 'blob',
      });
    }
    getStudentInternships(params: any, real: boolean = false): Observable<ApiModel<any>> {
      return this.apiService.get(this.service, `${this.basePathAPI}/managements/student-internship-report`, params, true, real);
    }
    exportStudentInternships(params: any, real: boolean = false) {
      return this.apiService.get(this.service, `${this.basePathAPI}/managements/student-internship-report/excel`, params, true, false, {
        responseType: 'blob',
      });
    }
    getStudentAchievement(params: any, real: boolean = false): Observable<ApiModel<any>> {
      return this.apiService.get(this.service, `${this.basePathAPI}/managements/student-achievement-report`, params, true, real);
    }
    exportStudentAchievement(params: any, real: boolean = false) {
      return this.apiService.get(this.service, `${this.basePathAPI}/managements/student-achievement-report/excel`, params, true, false, {
        responseType: 'blob',
      });
    }
    getUsernameStudentAndParent(params: any, real: boolean = false): Observable<ApiModel<any>> {
      return this.apiService.get(this.service, `${this.basePathAPI}/managements/list-of-username`, params, true, real);
    }
    exportUsernameStudentAndParent(params: any, real: boolean = false) {
      return this.apiService.get(this.service, `${this.basePathAPI}/managements/list-of-username/excel`, params, true, false, {
        responseType: 'blob',
      });
    }

    // SCORING
    scoringTeacherCommentStudents(params: any): Observable<ApiModel<any>> {
      return this.apiService.get(this.service, `${this.basePathAPI}/scorings/classes/teacher-comments/students`, params);
    }
    teacherCommentSubjects(params: any): Observable<ApiModel<Array<any>>> {
      return this.apiService.get(this.service, `${this.basePathAPI}/scorings/subjects/teacher-comments`, params);
    }
    getSpecialSubjectStudents(params: any): Observable<ApiModel<any>> {
      return this.apiService.get(this.service, `${this.basePathAPI}/scorings/special-subject-allocations/students`, params);
    }

    // STUDENT
    subjectFilteredStudent(params: Object): Observable<ApiModel<TeacherSubjectModel[]>> {
      return this.apiService.get(this.service, `${this.basePathAPI}/students/subjects/students`, params);
    }

}
