import {Injectable} from '@angular/core';
import {Router} from '@angular/router';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {ConfigService} from '../utils/config.service';
import {ApiModel} from '../data/api';
import {ApiService} from './api.service';
import {LibraryCategoryModel} from '../data/library-category';
import {LibraryLocationModel} from '../data/library-location';
import {LibraryPublisherModel} from '../data/library-publisher';
import {LibraryCollectionModel} from '../data/library-collection';
import {LibraryFormat} from '../data/library-format';
import {LibraryReturnModel} from '../data/library-return';
import {LibraryShelveModel} from '../data/library-shelve';
import {LibraryBorrow} from '../data/library-borrow';
import {LibrarySettingRuleModel} from '../data/library-setting-rule';

@Injectable()
export class LibraryService {
  private service = 'library';

  constructor(
    private http: HttpClient,
    private router: Router,
    private configService: ConfigService,
    private apiService: ApiService,
  ) {}


  categoryList(params: any, real: boolean = false): Observable<ApiModel<LibraryCategoryModel[]>> {
    return this.apiService.get(this.service, '/v1/categories', params, true, real);
  }

  categoryListSelect(params: any): Observable<ApiModel<LibraryCategoryModel[]>> {
    return this.apiService.get(this.service, `/v1/categories/select`, params);
  }

  categoryDetail(id: number): Observable<ApiModel<LibraryCategoryModel>> {
    return this.apiService.get(this.service, `/v1/categories/${id}`);
  }

  categorySave(data: LibraryCategoryModel): Observable<ApiModel<LibraryCategoryModel>> {
    return this.apiService.put(this.service, '/v1/categories', data);
  }

  categoryUpdate(id: number, data: LibraryCategoryModel): Observable<ApiModel<LibraryCategoryModel>> {
    return this.apiService.patch(this.service, `/v1/categories/${id}`, data);
  }

  categoryDelete(id: number): Observable<ApiModel<LibraryCategoryModel>> {
    return this.apiService.delete(this.service, `/v1/categories/${id}`);
  }

  locationList(params: any, real: boolean = false): Observable<ApiModel<LibraryLocationModel[]>> {
    return this.apiService.get(this.service, '/v1/locations', params, true, real);
  }

  locationDetail(locationId: number): Observable<ApiModel<LibraryLocationModel>> {
    return this.apiService.get(this.service, `/v1/locations/${locationId}`);
  }

  locationAdd(data: LibraryCategoryModel): Observable<ApiModel<LibraryLocationModel>> {
    return this.apiService.put(this.service, '/v1/locations', data);
  }

  locationUpdate(locationId: number, data: LibraryCategoryModel): Observable<ApiModel<LibraryLocationModel>> {
    return this.apiService.patch(this.service, `/v1/locations/${locationId}`, data);
  }

  locationDelete(locationId: number): Observable<ApiModel<LibraryLocationModel>> {
    return this.apiService.delete(this.service, `/v1/locations/${locationId}`);
  }

  locationListSelect(): Observable<ApiModel<LibraryLocationModel[]>> {
    return this.apiService.get(this.service, '/v1/locations/select');
  }

  publisherList(params: any, real: boolean = false): Observable<ApiModel<LibraryPublisherModel[]>> {
    return this.apiService.get(this.service, '/v1/publishers', params, true, real);
  }

  publisherListSelect(params: any): Observable<ApiModel<LibraryPublisherModel[]>> {
    return this.apiService.get(this.service, `/v1/publishers/select`, params);
  }

  publisherAdd(data: LibraryPublisherModel): Observable<ApiModel<LibraryPublisherModel>> {
    return this.apiService.put(this.service, '/v1/publishers', data);
  }

  publisherDelete(publisherId: number): Observable<ApiModel<LibraryPublisherModel>> {
    return this.apiService.delete(this.service, `/v1/publishers/${publisherId}`);
  }

  publisherDetail(publisherId: number): Observable<ApiModel<LibraryPublisherModel>> {
    return this.apiService.get(this.service, `/v1/publishers/${publisherId}`);
  }

  publisherEdit(data: LibraryPublisherModel, publisherId: number): Observable<ApiModel<LibraryPublisherModel>> {
    return this.apiService.patch(this.service, `/v1/publishers/${publisherId}`, data);
  }

  collectionList(params: any, real: boolean = false): Observable<ApiModel<LibraryCollectionModel[]>> {
    return this.apiService.get(this.service, '/v1/collections', params, true, real);
  }

  collectionListSelect(params: any): Observable<ApiModel<LibraryCollectionModel[]>> {
    return this.apiService.get(this.service, '/v1/collections/select', params);
  }

  collectionAdd(data: LibraryCollectionModel): Observable<ApiModel<LibraryCollectionModel>> {
    return this.apiService.put(this.service, '/v1/collections', data);
  }

  collectionDelete(collectionId: number): Observable<ApiModel<LibraryCollectionModel>> {
    return this.apiService.delete(this.service, `/v1/collections/${collectionId}`);
  }

  collectionDetail(collectionId: number): Observable<ApiModel<LibraryCollectionModel>> {
    return this.apiService.get(this.service, `/v1/collections/${collectionId}`);
  }

  collectionEdit(data: LibraryCollectionModel, collectionId: number): Observable<ApiModel<LibraryCollectionModel>> {
    return this.apiService.patch(this.service, `/v1/collections/${collectionId}`, data);
  }

  collectionSimpleExcel(params: any) {
    return this.apiService.get(this.service, '/v1/excel/sheet/collections/simple', params, true, false, {
      responseType: 'blob',
    });
  }

  shelveList(params: any, real: boolean = false): Observable<ApiModel<LibraryShelveModel[]>> {
    return this.apiService.get(this.service, '/v1/shelves', params, true, real);
  }

  shelveListSelect(params: any): Observable<ApiModel<LibraryShelveModel[]>> {
    return this.apiService.get(this.service, `/v1/shelves/select`, params);
  }

  formatListSelect(params: any): Observable<ApiModel<LibraryFormat[]>> {
    return this.apiService.get(this.service, `/v1/formats/select`, params);
  }

  formatList(params: any, real: boolean = false): Observable<ApiModel<Array<LibraryFormat>>> {
    return this.apiService.get(this.service, '/v1/formats', params, true, real);
  }

  formatAdd(data: LibraryFormat): Observable<ApiModel<LibraryFormat>> {
    return this.apiService.put(this.service, '/v1/formats', data);
  }

  formatEdit(data: LibraryFormat, formatId: number): Observable<ApiModel<LibraryFormat>> {
    return this.apiService.patch(this.service, `/v1/formats/${formatId}`, data);
  }

  formatDetail(formatId: number): Observable<ApiModel<LibraryFormat>> {
    return this.apiService.get(this.service, `/v1/formats/${formatId}`);
  }

  formatDelete(formatId: number): Observable<ApiModel<LibraryFormat>> {
    return this.apiService.delete(this.service, `/v1/formats/${formatId}`);
  }

  // BORROW
  borrowList(userId: number): Observable<ApiModel<Array<LibraryBorrow>>> {
    return this.apiService.get(this.service, `/v1/collections/select?user_id=${userId}`);
  }

  borrowDetail(collectionId: number): Observable<ApiModel<LibraryBorrow>> {
    return this.apiService.get(this.service, `/v1/collections/borrow?collection_id=${collectionId}`);
  }

  borrowAdd(data: LibraryBorrow): Observable<ApiModel<LibraryBorrow>> {
    return this.apiService.put(this.service, `/v1/borrows`, data);
  }

  // RETURN
  returnList(params: any): Observable<ApiModel<LibraryReturnModel[]>> {
    return this.apiService.get(this.service, `/v1/return`, params);
  }

  returnEdit(params: any): Observable<ApiModel<LibraryReturnModel>> {
    return this.apiService.put(this.service, `v1/return`, params);
  }

  // AUDIT
  auditList(params: any): Observable<ApiModel<any[]>> {
    return this.apiService.get(this.service, `/v1/audit-list`, params);
  }

  // SETTING RULE
  settingRuleList(): Observable<ApiModel<Array<LibrarySettingRuleModel>>> {
    return this.apiService.get(this.service, '/v1/setting');
  }

  settingRuleAddOrEdit(data: any[]): Observable<ApiModel<Array<LibrarySettingRuleModel>>> {
    return this.apiService.post(this.service, '/v1/setting', data);
  }

  settingRuleDelete(settingId: number): Observable<ApiModel<LibrarySettingRuleModel>> {
    return this.apiService.delete(this.service, `/v1/setting/${settingId}`);
  }
}
