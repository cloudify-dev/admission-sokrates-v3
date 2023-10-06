import {MasterCoachHistoryModel} from '../data/master-coach-history';
import {Injectable} from '@angular/core';
import {Router} from '@angular/router';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {ConfigService} from '../utils/config.service';
import {MasterCategoryModel} from '../data/master-category';
import {MasterCoachModel} from '../data/master-coach';
import {ExtracurricularRuleModel} from '../data/extracurricular-rule';
import {ExtracurricularMasterModel} from '../data/extracurricular-master';
import {ExtracurricularMasterCoachModel} from '../data/extracurricular-master-coach';
import {ExtracurricularMasterParticipantModel} from '../data/extracurricular-master-participant';
import {StudentOnlineRegistrationModel} from '../data/student-online-registration';
import {AcademicOnlineRegistrationModel} from '../data/academic-online-registration';
import {RuleOnlineRegistrationModel} from '../data/rule-online-registration';
import {ExculOnlineRegistrationModel} from '../data/excul-online-registration';
import {ExculCheckRegisterModel} from '../data/excul-check-register';
import {ExculCheckParticipantsModel} from '../data/excul-check-participants';
import { ApiModel } from '../data/api';
import {ApiService} from './api.service';

@Injectable()
export class ExtracurricularService {

  private service = 'extracurricular';

  constructor(
    private http: HttpClient,
    private router: Router,
    private configService: ConfigService,
    private apiService: ApiService,
  ) {
  }

  // MASTER CATEGORY
  masterCategoryList(params: any, real: boolean = false): Observable<ApiModel<MasterCategoryModel[]>> {
    return this.apiService.get(this.service, '/v1/categories', params, true, real);
  }

  masterCategoryDetail(category_id: number): Observable<ApiModel<MasterCategoryModel>> {
    return this.apiService.get(this.service, `/v1/categories/${category_id}`);
  }

  masterCategoryCreate(data: MasterCategoryModel): Observable<ApiModel<MasterCategoryModel>> {
    return this.apiService.put(this.service, '/v1/categories', data);
  }

  masterCategoryUpdate(category_id: number, data: MasterCategoryModel): Observable<ApiModel<MasterCategoryModel>> {
    return this.apiService.patch(this.service, `/v1/categories/${category_id}`, data);
  }

  masterCategoryDelete(category_id: number): Observable<ApiModel<MasterCategoryModel>> {
    return this.apiService.delete(this.service, `/v1/categories/${category_id}`);
  }

  masterCategoryExists(categoryId: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/categories/${categoryId}/exists`);
  }

  selectExculCategories(): Observable<ApiModel<MasterCategoryModel>> {
    return this.apiService.get(this.service, '/v1/categories/select');
  }

  // MASTER COACH
  masterCoachList(params: any, real: boolean = false): Observable<ApiModel<MasterCoachModel[]>> {
    return this.apiService.get(this.service, '/v1/coaches', params, true, real);
  }

  masterCoachDetail(coach_id: number): Observable<ApiModel<MasterCoachModel>> {
    return this.apiService.get(this.service, `/v1/coaches/${coach_id}`);
  }

  masterCoachCreate(data: MasterCoachModel): Observable<ApiModel<MasterCoachModel>> {
    return this.apiService.put(this.service, '/v1/coaches', data);
  }

  masterCoachHistoryCreate(coachId: number, data: MasterCoachHistoryModel): Observable<ApiModel<MasterCoachHistoryModel>> {
    return this.apiService.put(this.service, `/v1/coaches/coach-histories/${coachId}`, data);
  }

  masterCoachProfileUpdate(coach_id: number, data: MasterCoachModel): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/v1/coaches/${coach_id}`, data);
  }

  masterCoachHistoryUpdate(coachHistoryId: number, data: MasterCoachHistoryModel): Observable<ApiModel<MasterCoachHistoryModel>> {
    return this.apiService.patch(this.service, `/v1/coaches/coach-histories/${coachHistoryId}`, data);
  }
  masterCoachHistoryDelete(coachHistoryId: number): Observable<ApiModel<MasterCoachHistoryModel>> {
    return this.apiService.delete(this.service, `/v1/coaches/coach-histories/${coachHistoryId}`);
  }

  masterCoachExportExcel(params: any) {
    return this.apiService.get(this.service, '/v1/coaches/export-excel', params, true, false, {
      responseType: 'blob',
    });
  }

  selectCoaches(params: any): Observable<ApiModel<ExtracurricularMasterCoachModel[]>> {
    return this.apiService.get(this.service, '/v1/coaches/select', params);
  }

  masterCoachUnique(params: any): Observable<ApiModel<ExtracurricularMasterCoachModel>> {
    return this.apiService.get(this.service, '/v1/coaches/unique', params);
  }

  masterCoachActivation(params: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/v1/coaches/activation/${params}`);
  }
  // END MASTER COACH

  // MASTER EXTRACURRICULAR
  masterExtracurricularList(params: any, real: boolean = false): Observable<ApiModel<ExtracurricularMasterModel[]>> {
    return this.apiService.get(this.service, '/v1/extracurriculars', params, true, real);
  }

  masterExtracurricularDetail(id: number): Observable<ApiModel<ExtracurricularMasterModel>> {
    return this.apiService.get(this.service, `/v1/extracurriculars/${id}`);
  }

  masterExtracurricularCreate(data: ExtracurricularMasterModel): Observable<ApiModel<ExtracurricularMasterModel>> {
    return this.apiService.put(this.service, '/v1/extracurriculars', data);
  }

  masterExtracurricularUpdate(id: number, data: any): Observable<ApiModel<ExtracurricularMasterModel>> {
    return this.apiService.patch(this.service, `/v1/extracurriculars/${id}`, data);
  }

  masterExtracurricularDelete(id: number): Observable<ApiModel<ExtracurricularMasterModel>> {
    return this.apiService.delete(this.service, `/v1/extracurriculars/${id}`);
  }

  masterExtracurricularCopyFromExisting(params: Object): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, '/v1/extracurriculars/copy-from-existing', params);
  }

  selectExtracurricular(params: any): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/v1/extracurriculars/select', params);
  }

  masterExtracurricularStatusUpdate(id: number, status): Observable<ApiModel<ExtracurricularMasterModel>> {
    return this.apiService.patch(this.service, `/v1/extracurriculars/${id}/status`, status);
  }

  masterExtracurricularParticipantList(id: number): Observable<ApiModel<ExtracurricularMasterParticipantModel[]>> {
    return this.apiService.get(this.service, `/v1/extracurriculars/${id}/participants`);
  }

  masterExtracurricularExportExcel(params: any, real: boolean = false) {
    return this.apiService.get(this.service, '/v1/extracurriculars/export-excel', params, true, real, {
      responseType: 'blob',
    });
  }

  masterExtracurricularParticipantExportExcel(params: any, real: boolean = false) {
    return this.apiService.get(this.service, `/v1/extracurriculars/${params.excul_id}/participants/export-excel`, params, true, real, {
      responseType: 'blob',
    });
  }

  masterExtracurricularSessions(params: any): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/v1/extracurriculars/sessions', params);
  }

  masterExtracurricularRemoveSupervisor(exculId: number, exculSupervisorId: number): Observable<ApiModel<any>> {
    return this.apiService.delete(this.service, `/v1/extracurriculars/${exculId}/supervisors/${exculSupervisorId}`);
  }

  masterExtracurricularRemoveCoach(exculId: number, exculCoachId: number): Observable<ApiModel<any>> {
    return this.apiService.delete(this.service, `/v1/extracurriculars/${exculId}/coaches/${exculCoachId}`);
  }

  masterExtracurricularRemoveParticipant(exculId: number, studentId: number): Observable<ApiModel<any>> {
    return this.apiService.delete(this.service, `/v1/extracurriculars/${exculId}/student-attendances/${studentId}`);
  }
  // END MASTER EXTRACURRICULAR

  // EXTRACURRICULAR RULE
  extracurricularRuleList(params: any, real: boolean = false): Observable<ApiModel<ExtracurricularRuleModel[]>> {
    return this.apiService.get(this.service, '/v1/rules', params, true, real);
  }

  extracurricularRuleDetail(rule_id: number): Observable<ApiModel<ExtracurricularRuleModel>> {
    return this.apiService.get(this.service, `/v1/rules/${rule_id}`);
  }

  extracurricularRuleExists(rule_id: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/rules/${rule_id}/exists`);
  }

  extracurricularRuleCreate(data: ExtracurricularRuleModel): Observable<ApiModel<ExtracurricularRuleModel>> {
    return this.apiService.put(this.service, '/v1/rules', data);
  }

  extracurricularRuleUpdate(rule_id: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/v1/rules/${rule_id}`, data);
  }

  extracurricularRuleDelete(rule_id: number): Observable<ApiModel<ExtracurricularRuleModel>> {
    return this.apiService.delete(this.service, `/v1/rules/${rule_id}`);
  }

  selectExtracurricularRuleList(params: Object): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/v1/rules/select', params);
  }

  extracurricularFilteredYearLevels(params: any): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/v1/rules/year-level', params);
  }
  // END EXTRACURRICULAR RULE

  // EXTRACURRICULAR ATTENDANCE
  exculAttendanceListPaginated(params: any, real: boolean = false): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/extracurriculars/${params.excul_id}/attendances`, params, true, real);
  }

  exculAttendanceList(exculId: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/extracurriculars/${exculId}/attendances/all`);
  }

  exculAttendanceDetail(params: any): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/extracurriculars/${params.excul_id}/attendances/${params.date}`);
  }

  exculAttendanceUpdate(params: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/v1/extracurriculars/${params.excul_id}/attendances/${params.date}`, params);
  }

  exculAttendanceDelete(params: any): Observable<ApiModel<any>> {
    return this.apiService.delete(this.service, `/v1/extracurriculars/${params.excul_id}/attendances/${params.date}`);
  }
  // END EXTRACURRICULAR ATTENDANCE

  // ONLINE REGISTRATION
  studentDetail(user_id: number): Observable<ApiModel<StudentOnlineRegistrationModel>> {
    return this.apiService.get(this.service, `/v1/online-registrations/student/${user_id}`);
  }

  academicDetail(student_id: number): Observable<ApiModel<AcademicOnlineRegistrationModel>> {
    return this.apiService.get(this.service, `/v1/online-registrations/academic/${student_id}`);
  }

  ruleDetail(student_id: number): Observable<ApiModel<RuleOnlineRegistrationModel>> {
    return this.apiService.get(this.service, `/v1/online-registrations/rule/${student_id}`);
  }

  checkRegister(student_id: number): Observable<ApiModel<ExculCheckRegisterModel[]>> {
    return this.apiService.get(this.service, `/v1/online-registrations/check-register/${student_id}`);
  }

  getExcul(student_id: number): Observable<ApiModel<ExculOnlineRegistrationModel[]>> {
    return this.apiService.get(this.service, `/v1/online-registrations/excul/${student_id}`);
  }

  checkParticipants(excul_id: number): Observable<ApiModel<ExculCheckParticipantsModel[]>> {
    return this.apiService.get(this.service, `/v1/online-registrations/check-participants/${excul_id}`);
  }

  regisExcul(excul_id: number, student_id: number): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/v1/online-registrations/${student_id}/${excul_id}`);
  }
  // END ONLINE REGISTRATION
  exculOnlineList(body: any): Observable<ApiModel<any[]>> {
    return this.apiService.post(this.service, `/v1/online-registrations/details`, body);
  }


}

