import {Injectable} from '@angular/core';
import {Router} from '@angular/router';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {ConfigService} from '../utils/config.service';
import {ApiModel} from '../data/api';
import {ApiService} from './api.service';
import {TeacherListAttendanceData} from '../data/teacher-list-attendance';
import { saveAs } from 'file-saver';
import { map } from 'rxjs/operators';

@Injectable()
export class GraduateService {

  private service = 'graduate';

  constructor(
    private http: HttpClient,
    private router: Router,
    private configService: ConfigService,
    private apiService: ApiService,
  ) {
  }

  graduate(): any {
    return this.apiService.get(this.service,
        '/v1/list/graduate');
  }

  student(classId: number): any {
    return this.apiService.get(this.service,
        '/v1/list/student/' + classId);
  }


  studentGraduateApprovalList(params: any, real: boolean = false): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/v1/student-graduate-approvals', params, true, real);
  }

  studentGraduateApprovalSubmit(data: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, '/v1/student-graduate-approvals', data);
  }

  // STUDENT GRADUATE STATUS
  studentGraduateStatusList(params: any, real: boolean = false): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/v1/student-graduate-status', params, true, real);
  }

  studentGraduateStatusAdd(data: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, '/v1/student-graduate-status', data);
  }

  // GRADUATE STATUS
  graduateStatusList(): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/v1/graduate-status');
  }


  createV2(param: Object): any {
    return this.apiService.post(this.service,
      '/v1/create/criteria', param);
  }


  subject(param: Object) {
    return this.apiService.get(this.service,
      '/v1/list/subject/', param);
  }

  components(param: Object): any {
    return this.apiService.get(this.service,
      '/v1/list/components/', param);
  }

  criteriaSetupList(param: Object): any {
    return this.apiService.get(this.service,
      '/v1/list/criteria/', param);
  }

  criteriaSetupListById(id: Number): any {
    return this.apiService.get(this.service,
      '/v1/list/criteria-detail/' + id);
  }

  criteriaUpdate(param: Object): any {
    return this.apiService.post(this.service,
      '/v1/update/criteria', param);
  }

  criteriaDelete(param: Object): any {
    return this.apiService.post(this.service,
      '/v1/delete/criteria', param);
  }

}
