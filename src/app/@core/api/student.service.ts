import {Injectable} from '@angular/core';
import {ApiService} from './api.service';
import {Observable, of} from 'rxjs';
import {ApiModel} from '../data/api';
import { AchievementModel } from '../data/achievement';
import { OrganizationHistoryModel } from '../data/organization-history';
import { StudentAdditionalCategoryModel } from '../data/student-addtional-category';
import {Student} from '../data/student';
import {MedicalRecordModel} from '../data/medical-record';
import {OthersDataModel} from '../data/others-data';
import {InternshipModel} from '../data/internship';

@Injectable({
  providedIn: `root`,
})
export class StudentService {

  private service = `student-http`;
  private urlScheduleV2 = `/v2`;

  constructor(
    private apiService: ApiService,
  ) {
  }

  getAchievement(params: any): Observable<ApiModel<AchievementModel[]>> {
    return this.apiService.get(this.service, `/api${this.urlScheduleV2}/students/achievement`, params);
  }

  getAchievementDetail(student_achievement_id: number): Observable<ApiModel<AchievementModel>> {
    return this.apiService.get(this.service, `/api${this.urlScheduleV2}/students/achievement/${student_achievement_id}`);
  }

  achievementCreate(data: any): Observable<ApiModel<AchievementModel>> {
    return this.apiService.put(this.service, `/api${this.urlScheduleV2}/students/achievement`, data);
  }

  achievementUpdate(student_achievement_id: number, data: AchievementModel): Observable<ApiModel<AchievementModel>> {
    return this.apiService.patch(this.service, `/api${this.urlScheduleV2}/students/achievement/${student_achievement_id}`, data);
  }

  achievementDelete(student_achievement_id: number): Observable<ApiModel<AchievementModel>> {
    return this.apiService.delete(this.service, `/api${this.urlScheduleV2}/students/achievement/${student_achievement_id}`);
  }

  achievementExportExcel(params: any) {
    return this.apiService.get(this.service, `/api${this.urlScheduleV2}/excel/sheet/achievement`, params, true, false, {
      responseType: 'blob',
    });
  }

  getInternship(params: any): Observable<ApiModel<InternshipModel[]>> {
    return this.apiService.get(this.service, `/api${this.urlScheduleV2}/students/internship`, params);
  }

  getInternshipDetail(student_internship_id: number): Observable<ApiModel<InternshipModel>> {
    return this.apiService.get(this.service, `/api${this.urlScheduleV2}/students/internship/${student_internship_id}`);
  }

  internshipCreate(data: any): Observable<ApiModel<InternshipModel>> {
    return this.apiService.put(this.service, `/api${this.urlScheduleV2}/students/internship`, data);
  }

  internshipUpdate(student_internship_id: number, data: InternshipModel): Observable<ApiModel<InternshipModel>> {
    return this.apiService.patch(this.service, `/api${this.urlScheduleV2}/students/internship/${student_internship_id}`, data);
  }

  internshipDelete(student_internship_id: number): Observable<ApiModel<InternshipModel>> {
    return this.apiService.delete(this.service, `/api${this.urlScheduleV2}/students/internship/${student_internship_id}`);
  }

  internshipExportExcel(params: any) {
    return this.apiService.get(this.service, `/api${this.urlScheduleV2}/excel/sheet/internship`, params, true, false, {
      responseType: 'blob',
    });
  }

  studentSelectOption(params: Object): Observable<ApiModel<Student[]>> {
    return this.apiService.post(this.service, `/api${this.urlScheduleV2}/student/select`, params);
  }

  getOrganizationHistory(params: any): Observable<ApiModel<OrganizationHistoryModel[]>> {
    return this.apiService.get(this.service, `/api${this.urlScheduleV2}/students/organization-history`, params);
  }

  getOrganizationHistoryDetail(organization_history_id: number): Observable<ApiModel<OrganizationHistoryModel>> {
    return this.apiService.get(this.service, `/api${this.urlScheduleV2}/students/organization-history/${organization_history_id}`);
  }

  organizationHistoryCreate(data: any): Observable<ApiModel<OrganizationHistoryModel>> {
    return this.apiService.put(this.service, `/api${this.urlScheduleV2}/students/organization-history`, data);
  }

  organizationHistoryUpdate(organization_history_id: number, data: OrganizationHistoryModel):
    Observable<ApiModel<OrganizationHistoryModel>> {
    return this.apiService.patch(this.service, `/api${this.urlScheduleV2}/students/organization-history/${organization_history_id}`, data);
  }

  organizationHistoryDelete(organization_history_id: number): Observable<ApiModel<OrganizationHistoryModel>> {
    return this.apiService.delete(this.service, `/api${this.urlScheduleV2}/students/organization-history/${organization_history_id}`);
  }

  organizationHistoryExportExcel(params: any) {
    return this.apiService.get(this.service, `/api${this.urlScheduleV2}/excel/sheet/organization-history`, params, true, false, {
      responseType: 'blob',
    });
  }

  getMedicalRecordList(params: any, real: boolean = false): Observable<ApiModel<any[]>> {
    return this.apiService.get(this.service, `/api${this.urlScheduleV2}/students/medical-record`, params, true, real);
  }

  getMedicalRecordStatuses(params: any = null): Observable<ApiModel<MedicalRecordModel[]>> {
    return this.apiService.get(this.service, `/api${this.urlScheduleV2}/students/medical-record-status`, params);
  }

  getPriorityMedicalCategory(params: any = null): Observable<ApiModel<MedicalRecordModel[]>> {
    return this.apiService.get(this.service, `/api${this.urlScheduleV2}/students/medical-visit-priority-categories`, params);
  }

  saveMedicalRecord(data: MedicalRecordModel): Observable<ApiModel<MedicalRecordModel>> {
    return this.apiService.put(this.service, `/api${this.urlScheduleV2}/students/medical-record`, data);
  }

  getMedicalRecordVisitDate(params: any = null): Observable<ApiModel<MedicalRecordModel[]>> {
    return this.apiService.get(this.service, `/api${this.urlScheduleV2}/students/medical-record-visit-date`, params);
  }

  medicalRecordExportExcel(params: any) {
    return this.apiService.get(this.service, `/api${this.urlScheduleV2}/excel/sheet/medical-record`, params, true, false, {
      responseType: 'blob',
    });
  }

  getAdditionalCategory(params: any = null): Observable<ApiModel<OthersDataModel[]>> {
    return this.apiService.get(this.service, `/api${this.urlScheduleV2}/students/additional-categories`, params);
  }

  getFilteredStudentAdditionalData(params: any, real: boolean = false): Observable<ApiModel<any[]>> {
    return this.apiService.get(this.service, `/api${this.urlScheduleV2}/students/additional-data`, params, true, real);
  }

  saveStudentAdditionalData(data: { students: any; deleted_additional_data: any[] }): Observable<ApiModel<OthersDataModel>> {
    return this.apiService.put(this.service, `/api${this.urlScheduleV2}/students/additional-data`, data);
  }

  getStudents(data: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `/api${this.urlScheduleV2}/generate/class-allocation`, data);
  }

  additionalDataExportExcel(params: any) {
    return this.apiService.get(this.service, `/api${this.urlScheduleV2}/excel/sheet/additional-data`, params, true, false, {
      responseType: 'blob',
    });
  }

  // SCHOOL STORE
  studentFromParent(params: Object): Observable<ApiModel<any[]>> {
    return this.apiService.post(this.service, `/api${this.urlScheduleV2}/school-store/student-list`, params);
  }

  getStudentPortfolioAddList(params: any) {
    return this.apiService.get(this.service, `/api${this.urlScheduleV2}/students/portfolio/students`, params);
  }

  addStudentPortfolio(data: any) {
    return this.apiService.put(this.service, `/api${this.urlScheduleV2}/students/portfolio`, data);
  }

  getStudentPortfolioList(params: any, real: boolean = false) {
    return this.apiService.get(this.service, `/api${this.urlScheduleV2}/students/portfolio`, params, true, real);
  }

  getStudentPortfolioListPublished(params: any) {
    return this.apiService.get(this.service, `/api${this.urlScheduleV2}/students/portfolio/published`, params);
  }

  deleteStudentPortfolio(portfolio_id: number) {
    return this.apiService.delete(this.service, `/api${this.urlScheduleV2}/students/portfolio/${portfolio_id}`);
  }

  getStudentPortfolioDetail(portfolio_id: any) {
    return this.apiService.get(this.service, `/api${this.urlScheduleV2}/students/portfolio/${portfolio_id}`);
  }

  updateStudentPortfolio(data: any, portfolio_id: any) {
    return this.apiService.patch(this.service, `/api${this.urlScheduleV2}/students/portfolio/${portfolio_id}`, data);
  }

  massUpdateStudentPortfolio(data: any) {
    return this.apiService.patch(this.service, `/api${this.urlScheduleV2}/students/portfolio`, data);

  }

  // ADMISSION
  admissionStudentInternal(): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/api${this.urlScheduleV2}/admission/students/internal`);
  }

  getReportSummary(userUuid: any, isExpand: boolean, isReportDetail: boolean): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/api${this.urlScheduleV2}/get-childs?user_uuid=${userUuid}&is_expand=${isExpand}&is_report_detail=${isReportDetail}`);
  }
}
