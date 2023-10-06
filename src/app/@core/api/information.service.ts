import {Injectable} from '@angular/core';
import {Router} from '@angular/router';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {ConfigService} from '../utils/config.service';
import {ApiModel} from '../data/api';
import {ApiService} from './api.service';
import {LibraryCategoryModel} from '../data/library-category';

@Injectable()
export class InformationService {

  private service = 'information';

  constructor(
    private http: HttpClient,
    private router: Router,
    private configService: ConfigService,
    private apiService: ApiService,
  ) {
  }

  announcementList(params: any): Observable<ApiModel<any[]>> {
    return this.apiService.get(this.service, '/v1/announcements',  params);
  }

  announcementDetail(id: any): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/announcements/${id}`);
  }

  announcementSave(data: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, '/v1/announcements', data);
  }

  // searchTag(params: any): Observable<ApiModel<any>> {
  //   return this.apiService.get(this.service, `/v1/search-tags`, params);
  // }

  tagList(params: any): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/tags`, params);
  }

  informationTypeList(): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/information-types`);
  }

  announcementUpdate(id: number, data: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/v1/announcements/${id}`, data);
  }

  announcementDelete(id: number): Observable<ApiModel<any>> {
    return this.apiService.delete(this.service, `/v1/announcements/${id}`);
  }

  importantInformationList(params: any): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/important-informations`,  params);
  }

  lettersList(params: any): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/letters`,  params);
  }

  policiesList(params: any): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/v1/policies`,  params);
  }
}
