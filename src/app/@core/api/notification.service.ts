import {Injectable} from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {ActivatedRoute, Router} from '@angular/router';
import {from, Observable, Subject} from 'rxjs';
import {map, switchMap} from 'rxjs/operators';
import {BehaviorSubject} from 'rxjs/internal/BehaviorSubject';
import {ConfigService} from '../utils/config.service';
import {LocalStorageService} from '../utils/local-storage.service';
import {ROLE, RoleModel} from '../data/roles';
import {ApiModel} from '../data/api';
import {ApiService} from './api.service';

@Injectable({
    providedIn: 'root',
})

export class NotificationService {
    private service = 'notification-http';
    private urlNotificationV1 = '/v1';

    constructor(
        private apiService: ApiService,
        private configService: ConfigService,
        private localStorageService: LocalStorageService,
    ) {}

    getTenantNotificationSetting(params: any = {}, real: boolean = false): Observable<ApiModel<any>> {
        return this.apiService.get(this.service, `${this.urlNotificationV1}/tenant-notification-setting`, params, true, real);
    }

    updateUserSubscription(params: any = {}, real: boolean = false): Observable<ApiModel<any>> {
        return this.apiService.post(this.service, `${this.urlNotificationV1}/user-subscription`, params, true, real);
    }

    getNotification(params: any = {}, real: boolean = false): Observable<ApiModel<any>> {
        // dihardcode product id 4 dimana 4 adalah admission
        return this.apiService.get(this.service, `${this.urlNotificationV1}/get-user-notifications/4`, params, true, real);
    }

    updateAsRead(data: any): Observable<ApiModel<any>> {
        return this.apiService.post(this.service, `${this.urlNotificationV1}/update-as-read/4`, data);
    }
}
