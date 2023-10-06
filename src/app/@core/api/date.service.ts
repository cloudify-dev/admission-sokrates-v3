import {Injectable} from '@angular/core';
import {Router} from '@angular/router';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {ConfigService} from '../utils/config.service';
import {ApiModel} from '../data/api';
import {LocalStorageService} from '../utils/local-storage.service';
import {ApiService} from './api.service';
import {SchoolDayModel} from '../data/schoolday';
import {EventCategoryModel} from '../data/event-category';

@Injectable({
  providedIn: 'root',
})
export class DateService {

  private service = 'date';
  private urlTenantHostnameV1 = '/v1';

  constructor(
    private http: HttpClient,
    private router: Router,
    private configService: ConfigService,
    private localStorageService: LocalStorageService,
    private apiService: ApiService,
  ) {
  }

  getSchoolDays(): Observable<ApiModel<SchoolDayModel[]>> {
    return this.apiService.get(this.service, '/school-day/v1/school-days');
  }

  getEventCategories(params: any, real: boolean = false): Observable<ApiModel<EventCategoryModel[]>> {
    return this.apiService.get(this.service, '/event-category/v1/event-categories', params, true, real);
  }

  selectEventCategories(): Observable<ApiModel<EventCategoryModel[]>> {
    return this.apiService.get(this.service, '/event-category/v1/event-categories/select');
  }

  getEventCategoryDetail(event_category_id: number): Observable<ApiModel<EventCategoryModel>> {
    return this.apiService.get(this.service, `/event-category/v1/event-categories/${event_category_id}`);
  }

  createEventCategory(data: EventCategoryModel): Observable<ApiModel<EventCategoryModel>> {
    return this.apiService.put(this.service, '/event-category/v1/event-categories', data);
  }

  updateEventCategory(event_category_id: number, data: EventCategoryModel): Observable<ApiModel<EventCategoryModel>> {
    return this.apiService.patch(this.service, `/event-category/v1/event-categories/${event_category_id}`, data);
  }

  deleteEventCategory(event_category_id: number): Observable<ApiModel<EventCategoryModel>> {
    return this.apiService.delete(this.service, `/event-category/v1/event-categories/${event_category_id}`);
  }

  getEventCalendarsFiltered(params: any, real: boolean = false): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/event-calendar/v1/event-calendars/filtered', params, true, real);
  }

  getEventCalendars(): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/event-calendar/v1/event-calendars');
  }

  getEventCalendarDetail(eventCalendarId: string): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `/event-calendar/v1/event-calendars/${eventCalendarId}`);
  }

  createEventCalendar(params: any): Observable<ApiModel<any>> {
    return this.apiService.put(this.service, '/event-calendar/v1/event-calendars', params);
  }

  updateEventCalendar(eventCalendarId: string, data: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `/event-calendar/v1/event-calendars/${eventCalendarId}`, data);
  }

  deleteEventCalendar(eventCalendarId: string): Observable<ApiModel<any>> {
    return this.apiService.delete(this.service, `/event-calendar/v1/event-calendars/${eventCalendarId}`);
  }

  getSchoolCalendars(): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, '/school-calendar/v1/school-calendars');
  }
}
