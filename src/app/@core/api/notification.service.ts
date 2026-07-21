import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {ApiService} from './api.service';
import {ApiModel} from '../data/api';

@Injectable({
    providedIn: 'root',
})

export class NotificationService {
    private service = 'notification-http';
    private urlNotificationV1 = '/v1';

    constructor(
        private apiService: ApiService,
    ) {}

    getTenantNotificationSetting(params: any = {}, real: boolean = false): Observable<ApiModel<any>> {
        return this.apiService.get(this.service, `${this.urlNotificationV1}/tenant-notification-setting`, params, true, real);
    }

    updateUserSubscription(params: any = {}, real: boolean = false): Observable<ApiModel<any>> {
        return this.apiService.post(this.service, `${this.urlNotificationV1}/user-subscription`, params, true, real);
    }

    getList(productId: number): Observable<ApiModel<any>> {
        return this.apiService.get(this.service, `${this.urlNotificationV1}/get-user-notifications/${productId}`, {}, true, false);
    }

    markAsRead(productId: number, pk: string, sk: string): Observable<ApiModel<any>> {
        return this.apiService.post(this.service, `${this.urlNotificationV1}/update-as-read/${productId}`, { pk, sk }, true, false);
    }
}
