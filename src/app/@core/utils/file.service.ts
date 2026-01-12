import { Injectable } from '@angular/core';
import { S3Model } from '../data/s3';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { NbToastrService } from '@nebular/theme';
import Swal from 'sweetalert2';
import { ApiService } from '../api/api.service';
import { environment } from '../../../environments/environment';

@Injectable()
export class FileService {
  private service = 'file';

  constructor(private http: HttpClient, private apiService: ApiService, private toastrService: NbToastrService) {}

  /**
   * convert url / base64 to File
   * @param url
   * @param filename
   * @param mimeType
   */
  urlToFile(url: string, filename: string, mimeType: string): Promise<Response | File> {
    return fetch(url)
      .then((res) => res.blob())
      .then((blob) => new File([blob], filename, { type: mimeType }));
  }

  uploadFile(s3: S3Model, file): Observable<any> {
    return this.http.put<any>(s3.signed_url, file);
  }

  uploadMultipleS3(signedUrls: Array<any>, files) {
    const filteredFiles = files.filter((file) => {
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
    return this.http.get(url, { responseType: 'blob' });
  }

  async uploadS3Sync(signedUrl: string, file: File, hideNotification = false) {
    let isSuccess = false;

    // coba dilepas dulu yang ada optionsnya
    // if (!environment.local) {
    //   const options = { headers: { 'Content-Type': file.type, 'x-amz-acl': 'public-read' } };
    //   await this.http.put<any>(signedUrl, file, options)
    //     .toPromise()
    //     .then(res => {
    //       isSuccess = true;

    //       if (!hideNotification) {
    //         this.toastrService.success(file.name, 'File success to upload');
    //       }
    //     })
    //     .catch(err => {
    //       isSuccess = false;

    //       if (!hideNotification) {
    //         this.toastrService.danger(file.name, 'File failed to upload');
    //       }
    //     });
    // } else {
    await this.http
      .put<any>(signedUrl, file)
      .toPromise()
      .then((res) => {
        isSuccess = true;

        if (!hideNotification) {
          this.toastrService.success(file.name, 'File success to upload');
        }
      })
      .catch((err) => {
        isSuccess = false;

        if (!hideNotification) {
          this.toastrService.danger(file.name, 'File failed to upload');
        }
      });
    // }

    return isSuccess;
  }

  /**
   * Verify if file exists in S3 after upload
   * @param signedUrl - The signed URL used for upload (will be stripped of query params to get file URL)
   * @returns Promise<boolean> - true if file exists, false otherwise
   */
  async verifyS3Upload(signedUrl: string): Promise<boolean> {
    try {
      // Remove query parameters to get the actual file URL
      const fileUrl = signedUrl.split('?')[0];

      // Perform HEAD request to check if file exists
      await this.http.head(fileUrl, { observe: 'response' }).toPromise();

      return true;
    } catch (err) {
      // File doesn't exist or error occurred
      return false;
    }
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
        uploadedFiles.push(uploadedFile);
      }
      return uploadedFiles;
    } catch (e) {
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
        secure:
          file.type.includes('application/vnd.openxmlformats-officedocument') || file.type.includes('application/pdf')
            ? false
            : secure,
      };

      await this.getFilesSignedUrls(value).subscribe(
        async (response) => {
          file['url'] = response.data.url.substring(0, response.data.url.search(/\?/));
          file['path'] = response.data.path;
          file['status'] = await this.uploadS3Sync(response.data.url, file);
          resolve(file);
        },
        (error) => {
          file['status'] = false;
          resolve(file);
        },
      );
    });
  }
}
