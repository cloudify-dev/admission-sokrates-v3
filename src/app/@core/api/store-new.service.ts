import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

@Injectable()
export class StoreNewService {

  private service = 'store-http';
  // pakai v2 untuk new store

  constructor(
    private apiService: ApiService,
  ) {
  }

  getProductCategoryList() {
    return this.apiService.post(this.service, `/api/v2/product-categories`);
  }

  getFilteredProductList(params: any) {
    return this.apiService.post(this.service, `/api/v2/products`, params);
  }

  getProductDetail(productName: string, params: any): Observable<any> {
    return this.apiService.post(this.service, '/api/v2/products/detail/' + productName, params);
  }

  getFilteredShowcaseList(params: any) {
    return this.apiService.post(this.service, `/api/v2/showcases`, params);
  }

  getFilteredProductListByShowcaseId(params: any) {
    return this.apiService.post(this.service, `/api/v2/products/filtered/showcases`, params);
  }

  getShowcaseDetail(etalaseId: any): Observable<any> {
    return this.apiService.get(this.service, '/api/v2/showcases/detail/' + etalaseId);
  }
}
