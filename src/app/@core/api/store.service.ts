import {Injectable} from '@angular/core';
import {Observable, of} from 'rxjs';
import {ApiModel} from '../data/api';
import 'rxjs/add/observable/of';
import {ApiService} from './api.service';
import {BookModel} from '../data/store-book';
import {OtherProductModel} from '../data/store-others';
import {StationeryModel, StationeryTypeModel} from '../data/store-stationery';
import {UniformModel, UniformTypeModel} from '../data/store-uniform';

@Injectable({
  providedIn: 'root',
})
export class StoreService {

  private service = 'store';
  private urlTenantHostnameV1 = '/api/v1';

  constructor(
    private apiService: ApiService,
  ) {
  }

  // book
  getBookList(params: any = null, real: boolean = false): Observable<ApiModel<Array<BookModel>>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/books', params, true, real);
  }

  getBookDetail(bookId: number): Observable<ApiModel<BookModel>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + `/books/${bookId}`);
  }

  addBook(data: BookModel): Observable<ApiModel<BookModel>> {
    return this.apiService.put(this.service, this.urlTenantHostnameV1 + '/books', data);
  }

  addFromExistingBook(data: any): Observable<ApiModel<BookModel>> {
    return this.apiService.put(this.service, this.urlTenantHostnameV1 + '/books/add-existing', data);
  }

  editBook(bookId: number, data: BookModel): Observable<ApiModel<BookModel>> {
    return this.apiService.patch(this.service, this.urlTenantHostnameV1 + `/books/${bookId}`, data);
  }

  deleteBook(bookId: number): Observable<ApiModel<BookModel>> {
    return this.apiService.delete(this.service, this.urlTenantHostnameV1 + `/books/${bookId}`);
  }

  // uniform
  getUniformList(params: any = null, real: boolean = false): Observable<ApiModel<Array<UniformModel>>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/uniforms', params, true, real);
  }

  getUniformTypeList(params: any = null, real: boolean = false): Observable<ApiModel<Array<UniformTypeModel>>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + '/uniforms/type', params, true, real);
  }

  getUniformDetail(uniformId: number): Observable<ApiModel<UniformModel>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + `/uniforms/${uniformId}`);
  }

  addUniform(data: any): Observable<ApiModel<UniformModel>> {
    return this.apiService.put(this.service, this.urlTenantHostnameV1 + '/uniforms', data);
  }

  editUniform(uniformId: number, data: UniformModel): Observable<ApiModel<UniformModel>> {
    return this.apiService.patch(this.service, this.urlTenantHostnameV1 + `/uniforms/${uniformId}`, data);
  }

  deleteUniform(uniformId: number): Observable<ApiModel<UniformModel>> {
    return this.apiService.delete(this.service, this.urlTenantHostnameV1 + `/uniforms/${uniformId}`);
  }

  // stationery
  getStationeryList(params: any = null, real: boolean = false): Observable<ApiModel<Array<StationeryModel>>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/stationeries', params, true, real);
  }

  getStationeryTypeList(params: any = null, real: boolean = false): Observable<ApiModel<Array<StationeryTypeModel>>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + '/stationeries/type', params, true, real);
  }

  getStationeryDetail(stationeryId: number): Observable<ApiModel<StationeryModel>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + `/stationeries/${stationeryId}`);
  }

  addStationery(data: StationeryModel): Observable<ApiModel<StationeryModel>> {
    return this.apiService.put(this.service, this.urlTenantHostnameV1 + '/stationeries', data);
  }

  editStationery(stationeryId: number, data: StationeryModel): Observable<ApiModel<StationeryModel>> {
    return this.apiService.patch(this.service, this.urlTenantHostnameV1 + `/stationeries/${stationeryId}`, data);
  }

  deleteStationery(stationeryId: number): Observable<ApiModel<StationeryModel>> {
    return this.apiService.delete(this.service, this.urlTenantHostnameV1 + `/stationeries/${stationeryId}`);
  }

  // other product
  getOtherProductList(params: any = null, real: boolean = false): Observable<ApiModel<Array<OtherProductModel>>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/other-products', params, true, real);
  }

  getOtherProductDetail(otherProductId: number): Observable<ApiModel<OtherProductModel>> {
    return this.apiService.get(this.service, this.urlTenantHostnameV1 + `/other-products/${otherProductId}`);
  }

  addOtherProduct(data: OtherProductModel): Observable<ApiModel<OtherProductModel>> {
    return this.apiService.put(this.service, this.urlTenantHostnameV1 + '/other-products', data);
  }

  editOtherProduct(otherProductId: number, data: OtherProductModel): Observable<ApiModel<OtherProductModel>> {
    return this.apiService.patch(this.service, this.urlTenantHostnameV1 + `/other-products/${otherProductId}`, data);
  }

  deleteOtherProduct(otherProductId: number): Observable<ApiModel<OtherProductModel>> {
    return this.apiService.delete(this.service, this.urlTenantHostnameV1 + `/other-products/${otherProductId}`);
  }

  // excel
  bookSimpleExportExcel(params: any) {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/excel/sheet/book/simple', params, true, false, {
      responseType: 'blob',
    });
  }

  uniformSimpleExportExcel(params: any) {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/excel/sheet/uniform/simple', params, true, false, {
      responseType: 'blob',
    });
  }

  stationerySimpleExportExcel(params: any) {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/excel/sheet/stationery/simple', params, true, false, {
      responseType: 'blob',
    });
  }

  otherProductSimpleExportExcel(params: any) {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/excel/sheet/other-product/simple', params, true, false, {
      responseType: 'blob',
    });
  }

  // school-store
  getSchoolStoreUniformList(params: any = null): Observable<ApiModel<Array<UniformModel>>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/school-store/uniforms', params);
  }

  getSchoolStoreStationeryList(params: any = null): Observable<ApiModel<Array<StationeryModel>>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/school-store/stationeries', params);
  }

  getSchoolStoreOtherProductList(params: any = null): Observable<ApiModel<Array<OtherProductModel>>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/school-store/other-products', params);
  }

  getSchoolStoreBookList(params: any = null): Observable<ApiModel<Array<OtherProductModel>>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/school-store/books', params);
  }

  addUniformtoCart(params: any): Observable<any> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/school-store/uniforms/cart', params);
  }

  addBooktoCart(params: any): Observable<any> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/school-store/books/cart', params);
  }

  addStationerytoCart(params: any): Observable<any> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/school-store/stationeries/cart', params);
  }

  addOtherProducttoCart(params: any): Observable<any> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/school-store/other-products/cart', params);
  }

  getCartList(params: any): Observable<any> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/school-store/cart', params);
  }

  removeItemfromCart(params: any): Observable<any> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/school-store/cart/remove', params);
  }

  changeQuantityCart(params: any): Observable<any> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/school-store/cart/quantity', params);
  }

  cartCheckout(params: any): Observable<any> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/school-store/cart/checkout', params);
  }

  // ITEM APPROVAL LIST
  getItemApprovalOtherProductList(params: any = null, real: boolean = false): Observable<ApiModel<Array<OtherProductModel>>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/other-products/approval', params, true, real);
  }

  getItemApprovalBookList(params: any = null, real: boolean = false): Observable<ApiModel<Array<BookModel>>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/books/approval', params, true, real);
  }

  getItemApprovalUniformList(params: any = null, real: boolean = false): Observable<ApiModel<Array<UniformModel>>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/uniforms/approval', params, true, real);
  }

  getItemApprovalStationeryList(params: any = null, real: boolean = false): Observable<ApiModel<Array<StationeryModel>>> {
    return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/stationeries/approval', params, true, real);
  }

  updateBookApproval(data: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, this.urlTenantHostnameV1 + `/books/approval`, data);
  }

  updateOtherProductApproval(data: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, this.urlTenantHostnameV1 + `/other-products/approval`, data);
  }

  updateStationeryApproval(data: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, this.urlTenantHostnameV1 + `/stationeries/approval`, data);
  }

  updateUniformApproval(data: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, this.urlTenantHostnameV1 + `/uniforms/approval`, data);
  }
}
