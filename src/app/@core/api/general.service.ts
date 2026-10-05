import { Injectable } from '@angular/core';
import {ApiService} from './api.service';
import {Observable, of} from 'rxjs';
import {ApiModel} from '../data/api';
import { ReligionModel } from '../data/religion';
import { CountryModel } from '../data/country';
import { NationalityModel } from '../data/nationality';
import { ProvinceModel } from '../data/province';
import { BloodTypesModule } from '../../@theme/components/select-options/blood-types/blood-types.module';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { MasterDataCacheService } from './master-data-cache.service';

@Injectable({
  providedIn: 'root',
})
export class GeneralService {

  private service = 'general-http';
  private urlTenantHostnameV1 = '/v2';

  constructor(
    private apiService: ApiService,
    private http: HttpClient,
    private masterDataCacheService: MasterDataCacheService,
  ) {
  }

  getReligions(params: any = null): Observable<ApiModel<ReligionModel[]>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + '/religion-list', params);
  }

  getCountries(params: any = null): Observable<ApiModel<CountryModel[]>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + '/country-list', params);
  }

  getProvinces(): Observable<ApiModel<ProvinceModel[]>> {
    return this.masterDataCacheService.getCachedData(
      'general_provinces',
      () => this.apiService.get(this.service, this.urlTenantHostnameV1 + '/province-list'),
    );
  }

  getRegencies(provinceId: number): Observable<ApiModel<any[]>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + `/regency-list/${provinceId}`);
  }

  getSubdistricts(regencyId: number): Observable<ApiModel<any[]>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + `/subdistrict-list/${regencyId}`);
  }

  getVillages(subdistrictId: number): Observable<ApiModel<any[]>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + `/village-list/${subdistrictId}`);
  }

  getNationalities(params: any = null): Observable<ApiModel<NationalityModel[]>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + '/nationality-list', params);
  }

  getReligion(religion_id: number ): Observable<ApiModel<ReligionModel>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 +  `/religion-detail/${religion_id}`);
  }
  getCountry(country_id: number ): Observable<ApiModel<CountryModel>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + `/country-detail/${country_id}`);
  }

  getProvince(province_id: number): Observable<ApiModel<ProvinceModel>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + `/province-detail/${province_id}`);
  }

  getNationality(nationality_id): Observable<ApiModel<NationalityModel>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + `/nationality-detail/${nationality_id}`);
  }

  getBloodTypes(params: any = null): Observable<ApiModel<BloodTypesModule[]>> {
    // Jika ada params, tidak menggunakan cache
    if (params) {
      return this.apiService.get(this.service, this.urlTenantHostnameV1 + '/blood-types', params);
    }
    // Jika tidak ada params, gunakan cache
    return this.masterDataCacheService.getCachedData(
      'general_blood_types',
      () => this.apiService.get(this.service, this.urlTenantHostnameV1 + '/blood-types', params),
    );
  }

  getAdmissionErrorDetail(errorUuid: string): Observable<ApiModel<any>> {
    return this.apiService.get(
      this.service,
      `${this.urlTenantHostnameV1}/error-detail/${encodeURIComponent(errorUuid)}`,
      {
        apps: 'MICROSERVICE',
        service: 'ADMISSION',
      },
    );
  }
}
