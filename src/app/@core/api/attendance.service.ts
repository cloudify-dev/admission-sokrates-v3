import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ConfigService } from '../utils/config.service';
import { ApiModel } from '../data/api';
import { ApiService } from './api.service';
import { TeacherListAttendanceData } from '../data/teacher-list-attendance';

@Injectable()
export class AttendanceService {
  private service = 'attendance-http';
  private urlVersion = 'v2';

  constructor(
    private http: HttpClient,
    private router: Router,
    private configService: ConfigService,
    private apiService: ApiService,
  ) {}

  // tslint:disable-next-line:max-line-length
  getTeacherAttendanceList(params: Object): Observable<ApiModel<TeacherListAttendanceData[]>> {
    return this.apiService.get(this.service, `/api/${this.urlVersion}/teacher-attendance/attendance-list`, params);
  }

  createTeacherAttendance(data) {
    return this.apiService.put(this.service, `/api/${this.urlVersion}/teacher-attendance/create`, data);
  }

  updateTeacherAttendance(data) {
    return this.apiService.put(this.service, `/api/${this.urlVersion}/teacher-attendance/update`, data);
  }

  getTeacherAttendanceDays(params: Object): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/api/${this.urlVersion}/teacher-attendance/days`, params);
  }

  // tslint:disable-next-line:max-line-length
  teacherListAttendanceDetails(
    academicYear: string,
    schoolLevelRelationId: number,
    date: string,
  ): Observable<ApiModel<TeacherListAttendanceData[]>> {
    return this.apiService.get(
      this.service,
      `/api/${this.urlVersion}/teacher-attendance/teacher-list-detail/${academicYear}/${schoolLevelRelationId}/${date}`,
    );
  }

  getMasterAttendance() {
    return this.apiService.get(this.service, `/api/${this.urlVersion}/master/list`);
  }

  saveAttendanceListDailyByAdmin(params): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `/api/${this.urlVersion}/daily-by-admin/save-attendance-list/${params.class_id}`, params);
  }

  saveAttendanceDailyByAdmin(params: Object): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `/api/${this.urlVersion}/daily-by-admin/save-attendance`, params);
  }

  getMoreDetailsDailyByAdmin(classId, date): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/api/${this.urlVersion}/daily-by-admin/details/` + classId + `/` + date);
  }

  getUploadStudentListDailyByAdmin(classId): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/api/${this.urlVersion}/daily-by-admin/upload-get-students/` + classId);
  }

  getAttendanceListDailyByAdmin(params: any, classId, real: boolean = false): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/api/${this.urlVersion}/daily-by-admin/${classId}/academic-calendar`, params, true, real);
  }
  saveUploadDailyByAdmin(params: Object): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `/api/${this.urlVersion}/daily-by-admin/upload-save-attendance`, params);
  }

  getStudentListDailyAttendance(params, real: boolean = false): Observable<ApiModel<any>> {
    return this.apiService.get(
      this.service,
      `/api/${this.urlVersion}/daily-attendance/details/${params.class_id}/${params.date}`,
      null,
      true,
      real,
    );
  }

  getDateListDailyAttendance(params, real: boolean = false): Observable<ApiModel<any>> {
    return this.apiService.get(
      this.service,
      `/api/${this.urlVersion}/daily-attendance/${params.class_id}/academic-calendar`,
      params,
      true,
      real,
    );
  }

  getTodayInfoDailyAttendance(classId): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/api/${this.urlVersion}/daily-attendance/get-today-info/` + classId);
  }

  saveAttendanceDailyAttendance(params: Object): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `/api/${this.urlVersion}/daily-attendance/save-attendance`, params);
  }

  getDateListAttendanceSession(params: Object): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/api/${this.urlVersion}/attendance-by-session/attendances`, params);
  }

  getStudentListAttendanceSession(scheduleUuid): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/api/${this.urlVersion}/attendance-by-session/attendances/${scheduleUuid}`);
  }
  saveAttendanceSession(params: Object): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `/api/${this.urlVersion}/attendance-by-session/attendances`, params);
  }

  setHomeLearningDailyAttendance(params: Object): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `/api/${this.urlVersion}/daily-attendance/set-home-learning`, params);
  }

  getTodayInfoAttendanceStudentPJJ(): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/api/${this.urlVersion}/attendance-student-pjj/get-today-info`);
  }

  saveAttendanceStudentPJJ(params: Object): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/api/${this.urlVersion}/attendance-student-pjj/save-attendance`, params);
  }

  disableDate(params: Object): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, `/api/${this.urlVersion}/daily-by-admin/disable`, params);
  }

  enableDate(params: Object): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, `/api/${this.urlVersion}/daily-by-admin/enable`, params);
  }

  disableList(classId: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/api/${this.urlVersion}/daily-by-admin/disable-list/${classId}`);
  }

  listDailyAttendance(body): Observable<ApiModel<any[]>> {
    let apiString = `/api/${this.urlVersion}/daily-attendance?`;
    for (const keys of Object.keys(body)) {
      if (body[keys] === null || body[keys] === undefined || body[keys] === '' ) continue;
      apiString = apiString + `${keys}=${body[keys]}&`;
    }
    return this.apiService.get(this.service, apiString);
  }

  // ADMISSION
  saveTestAttendance(criteriaId: number, data: any): Observable<ApiModel<Array<any>>> {
    return this.apiService.patch(this.service, `/api/${this.urlVersion}/test-attendances/${criteriaId}`, data);
  }

  scanAttendance(criteriaId: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/api/${this.urlVersion}/test-attendances/${criteriaId}/scan`, data);
  }

  // MANAGEMENT REPORTS
  studentAttendanceSummary(body): Observable<ApiModel<any[]>> {
    let apiString = `/api/${this.urlVersion}/student-attendance-summary?`;
    for (const keys of Object.keys(body)) {
      if (body[keys] === null || body[keys] === undefined || body[keys] === '' ) continue;
      apiString = apiString + `${keys}=${body[keys]}&`;
    }
    return this.apiService.get(this.service, apiString);
  }
}
