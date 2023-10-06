import {Injectable} from '@angular/core';
import {ApiService} from './api.service';
import {Observable} from 'rxjs';
import {ApiModel} from '../data/api';

@Injectable({
  providedIn: 'root',
})
export class MessageService {

  private service = 'message';

  constructor(
    private apiService: ApiService,
  ) {
  }

  getInboxList(params: any, real: boolean = false): Observable<ApiModel<any[]>> {
    return this.apiService.get(this.service, '/api/v1/inboxes', params, true, real);
  }

  getSentList(params: any, real: boolean = false): Observable<ApiModel<any[]>> {
    return this.apiService.get(this.service, '/api/v1/sents', params, true, real);
  }

  getTrashList(params: any, real: boolean = false): Observable<ApiModel<any[]>> {
    return this.apiService.get(this.service, '/api/v1/trashes', params, true, real);
  }

}
