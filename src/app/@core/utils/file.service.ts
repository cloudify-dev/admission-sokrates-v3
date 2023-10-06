import {Injectable} from '@angular/core';
import {S3Model} from '../data/s3';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import { NbToastrService } from '@nebular/theme';
import Swal from 'sweetalert2';
import {ApiService} from '../api/api.service';

@Injectable()
export class FileService {

  private service = 'file';

  constructor(
    private http: HttpClient,
    private apiService: ApiService,
    private toastrService: NbToastrService,
  ) {
  }

  /**
   * convert url / base64 to File
   * @param url
   * @param filename
   * @param mimeType
   */
  urlToFile(url: string, filename: string, mimeType: string): Promise<Response | File> {
    return (fetch(url)
        .then(res => res.blob())
        .then(blob => new File([blob], filename, {type: mimeType}))
    );
  }

  uploadFile(s3: S3Model, file): Observable<any> {
    return this.http.put<any>(s3.signed_url, file);
  }

  uploadMultipleS3(signedUrls: Array<any>, files) {
    const filteredFiles = files.filter(file => {
      return file instanceof File || file instanceof Blob;
    });

    for (const signedUrl of signedUrls) {
      for (const file of filteredFiles) {
        if (file.name !== signedUrl.name) {
          continue;
        }

        this.uploadFile(signedUrl.url, file);
      }
    }
  }

  downloadFile(url: string): Observable<Blob> {
    return this.http.get(url, {responseType: 'blob'});
  }

  async uploadS3Sync(signedUrl: string, file: File, hideNotification = false) {
    let isSuccess = false;
    const options = {headers: {'Content-Type': file.type, 'x-amz-acl': 'public-read'}};
    await this.http.put<any>(signedUrl, file, options)
      .toPromise()
      .then(res => {
        if (!hideNotification) {
          this.toastrService.success(file.name, 'File success to upload');
          isSuccess = true;
        }
      })
      .catch(err => {
        if (!hideNotification) {
          this.toastrService.danger(file.name, 'File failed to upload');
          isSuccess = false;
        }
      });
    return isSuccess;
  }

  getFilesSignedUrls(data): Observable<any> {
    return this.apiService.post(this.service, `/image-upload/v1`, data);
  }
  async uploadFilesS3(files: File[], path: string, secure = false): Promise<any> {
    Swal.fire({
      title: 'Uploading Files',
      showConfirmButton: false,
      showCancelButton: false,
      allowOutsideClick: false,
    });
    Swal.showLoading();

    const uploadedFiles = [];
    try {
      for (const file of files) {
        const res = await this.uploadFileS3(file, path, secure);
        const uploadedFile = {
          name: res['name'],
          type: res['type'],
          path: res['path'],
          url: res['url'],
          status: res['status'],
        };
        // tslint:disable-next-line: no-console
        console.log('uf', uploadedFile);
        uploadedFiles.push(uploadedFile);
      }
      return uploadedFiles;
    } catch (e) {
      // tslint:disable-next-line: no-console
      console.log(e);
    } finally {
      Swal.close();
    }
  }

  uploadFileS3(file: File, path: string, secure = false): Promise<any> {
    return new Promise(async (resolve, reject) => {
      const value = {
        name: file.name,
        type: file.type,
        path: path,
        secure: file.type.includes('application/vnd.openxmlformats-officedocument') || file.type.includes('application/pdf') ? false : secure,
      };
      await this.getFilesSignedUrls(value)
        .subscribe(async response => {
          // tslint:disable-next-line: no-console
          console.log('res', response);
          file['url'] = response.data.url.substring(0, response.data.url.search(/\?/));
          file['path'] = response.data.path;
          file['status'] = await this.uploadS3Sync(response.data.url, file);
          resolve(file);
        }, error => {
          file['status'] = false;
          resolve(file);
        });
    });
  }

}
