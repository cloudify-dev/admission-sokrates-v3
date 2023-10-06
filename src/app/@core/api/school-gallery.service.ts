import {Injectable} from '@angular/core';
import {Router} from '@angular/router';
import {HttpClient} from '@angular/common/http';
import {Observable, of} from 'rxjs';
import {ConfigService} from '../utils/config.service';
import {ApiModel} from '../data/api';
import {ApiService} from './api.service';
import {SchoolGalleryNewsletterModel} from '../data/school-gallery-newsletter';
import {SchoolGalleryAlbumModel} from '../data/school-gallery-album';

@Injectable()
export class SchoolGalleryService {
  private service = 'gallery';

  constructor(
    private http: HttpClient,
    private router: Router,
    private configService: ConfigService,
    private apiService: ApiService,
  ) {
  }

  AlbumList(param: any, real: boolean = false): Observable<ApiModel<SchoolGalleryAlbumModel[]>> {
    return this.apiService.get(this.service, `/v1/albums`, param, true, real);
  }

  NewsletterList(param: any, real: boolean = false): Observable<ApiModel<SchoolGalleryNewsletterModel[]>> {
    return this.apiService.get(this.service, `/v1/newsletters`, param, true, real);
  }

  albumAdd(data: SchoolGalleryAlbumModel): Observable<ApiModel<SchoolGalleryAlbumModel>> {
    return this.apiService.put(this.service, `/v1/albums`, data);
  }

  newsletterAdd(data: SchoolGalleryNewsletterModel): Observable<ApiModel<SchoolGalleryNewsletterModel>> {
    return this.apiService.put(this.service, `/v1/newsletters`, data);
  }

  albumDetail(gallery_album_id: number): Observable<ApiModel<SchoolGalleryAlbumModel>> {
    return this.apiService.get(this.service, `/v1/albums/${gallery_album_id}`);
  }

  newsletterDetail(gallery_newsletter_id: number): Observable<ApiModel<SchoolGalleryNewsletterModel>> {
    return this.apiService.get(this.service, `/v1/newsletters/${gallery_newsletter_id}`);
  }

  albumUpdate(gallery_album_id: number, data: SchoolGalleryAlbumModel): Observable<ApiModel<SchoolGalleryAlbumModel>> {
    return this.apiService.patch(this.service, `/v1/albums/${gallery_album_id}`, data);
  }

  newsletterUpdate(gallery_newsletter_id: number, data: SchoolGalleryNewsletterModel): Observable<ApiModel<SchoolGalleryNewsletterModel>> {
    return this.apiService.patch(this.service, `/v1/newsletters/${gallery_newsletter_id}`, data);
  }

  newsletterDelete(gallery_newsletter_id: number): Observable<ApiModel<SchoolGalleryNewsletterModel>> {
    return this.apiService.delete(this.service, `/v1/newsletters/${gallery_newsletter_id}`);
  }

  albumDelete(gallery_album_id: number): Observable<ApiModel<SchoolGalleryAlbumModel>> {
    return this.apiService.delete(this.service, `/v1/albums/${gallery_album_id}`);
  }
}
