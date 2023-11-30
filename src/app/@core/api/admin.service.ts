import {Injectable} from '@angular/core';
import {Router} from '@angular/router';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {ConfigService} from '../utils/config.service';
import {ApiModel} from '../data/api';
import {ApiService} from './api.service';

@Injectable()
export class AdminService {

  private service = 'admin-http';

  constructor(
    private http: HttpClient,
    private router: Router,
    private configService: ConfigService,
    private apiService: ApiService,
  ) {
  }

  menuList(): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/api/v1/menu');
  }
}
