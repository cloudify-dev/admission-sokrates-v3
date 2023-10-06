import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ConfigService } from '../utils/config.service';
import { ApiModel } from '../data/api';
import { ApiService } from './api.service';
import { Observable } from 'rxjs';
import { PersonnelModel } from '../data/personnel';
import { PersonnelEmploymentModel } from '../data/personnel-employment';
import { PersonnelAchievementModel } from '../data/personnel-achievement';
import { PersonnelSkillModel } from '../data/personnel-skills';
import { WorkingExperienceModel } from '../data/personnel-working';
import {ExtracurricularMasterSupervisorModel} from '../data/extracurricular-master-supervisor';

@Injectable()
export class PersonnelService {
  // Eko 21 Juni 2023
  // Uji coba pakai HTTP API
  private service = 'personnel-http';
  private urlTenantHostnameV1 = '/v2';
  // private service = 'personnel';
  // private urlTenantHostnameV1 = '/v1';

  constructor(
    private http: HttpClient,
    private router: Router,
    private configService: ConfigService,
    private apiService: ApiService,
  ) {}

  getPersonnelList(params: any, real: boolean = false): Observable<ApiModel<PersonnelModel[]>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + '/staff', params);
  }

  getUploadEdit(params: any, real: boolean = false): Observable<ApiModel<PersonnelModel[]>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + '/get-edit-select-staff', params);
  }

  getSupervisorList(): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + '/supervisor');
  }

  checkDigitalSignature(id: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + `/digital-signature/${id}`);
  }

  getPersonnelEducation(id: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + `/education/${id}`);
  }

  getPersonnelEmployments(id: number): Observable<ApiModel<PersonnelEmploymentModel[]>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + `/employments/${id}`);
  }

  getPersonnelAchievements(id: number): Observable<ApiModel<PersonnelAchievementModel[]>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + `/achievements/${id}`);
  }

  getPersonnelWorkingExperience(id: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + `/working-experience/${id}`);
  }

  getPersonnelSkills(id: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + `/skill/${id}`);
  }

  getPersonnelProfile(id: number): Observable<ApiModel<PersonnelModel>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + `/profile/${id}`);
  }

  getPersonnelGeneratedData(param: any): Observable<any> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/personnel-tenant-setting', param);
  }

  deletePersonnel(param: any = null, id: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + `/delete-staff/${id}`, param);
  }

  deleteSkill(param: any, id: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + `/delete-skill/${id}`, param);
  }

  deleteWorkingExperience(param: any, id: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + `/delete-working-experience/${id}`, param);
  }

  deleteEmployment(param: any, id: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + `/delete-employment/${id}`, param);
  }

  deleteAchievement(param: any, id: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + `/delete-achievement/${id}`, param);
  }

  deleteEducation(param: any, id: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + `/delete-education/${id}`, param);
  }

  addAchievements(id: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + `/add-achievements/${id}`, data);
  }

  addPersonnelEducations(id: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + `/add-educations/${id}`, data);
  }

  addPersonnelSkills(id: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + `/add-skills/${id}`, data);
  }

  addPersonnelEmployment(id: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + `/add-employments/${id}`, data);
  }

  addWorkingExperience(id: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + `/add-working-experience/${id}`, data);
  }

  addPersonnel(data: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/add-personnel', data);
  }

  setActiveInactive(data: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/set-active', data);
  }

  storePersonnelPhoto(param: Object): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/profile/photo', param);
  }

  storeDigitalSignature(param: Object): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/profile/digital-signature', param);
  }

  updateAchievement(data: any, id: number): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + `/update-achievement/${id}`, data);
  }

  updateEducations(data: any, id: number): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + `/update-education/${id}`, data);
  }

  updatePersonnel(data: any, id: number): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + `/update-personnel/${id}`, data);
  }

  updateWorkingExperience(data: any, id: number): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + `/update-working-experience/${id}`, data);
  }

  updateSkills(data: any, id: number): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + `/update-skills/${id}`, data);
  }

  updateEmployment(data: any, id: number): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + `/update-employment/${id}`, data);
  }

  uploadStaff(data: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/upload-select-staff', data);
  }

  exportExcel(data: any) {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + '/export-staff', data, true, false, {
      responseType: 'blob',
    });
  }

  getStaffList(data: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/staff-filtered', data);
  }

  photoUploadPreview(data: any): Observable<ApiModel<Array<any>>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/photo/upload/preview', data);
  }

  photoUploadSubmit(data: any): Observable<ApiModel<Array<any>>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/photo/upload/submit', data);
  }

  getSupervisorListFiltered(params: Object, real: boolean = false): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + '/supervisors/filtered', params, true, real);
  }

  addAdditionalData(id: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + `/add-additional-data/${id}`, data);
  }

  getAdditionalData(id: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + `/additional-data/${id}`);
  }

  deleteAdditionalData(param: any, id: number): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + `/delete-additional-data/${id}`, param);
  }

  updateAdditionalData(data: any, id: number): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + `/update-additional-data/${id}`, data);
  }

  // MANAGEMENT

  managementStaffSkillReport(params: Object, real: boolean = false): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + '/managements/teacher-skill-reports', params, true, real);
  }

  exportManagementStaffSkillReport(data: any) {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + '/managements/teacher-skill-reports/excel', data, true, false, {
      responseType: 'blob',
    });
  }

  managementStaffAchievement(params: Object, real: boolean = false): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + '/managements/teacher-achievements', params, true, real);
  }

  exportManagementStaffAchievement(data: any) {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + '/managements/teacher-achievements/excel', data, true, false, {
      responseType: 'blob',
    });
  }

  exportUsernameStaff(data: any) {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + '/managements/list-of-username/excel', data, true, false, {
      responseType: 'blob',
    });
  }

}
