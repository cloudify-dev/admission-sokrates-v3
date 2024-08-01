import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { SettingService } from './setting.service';
import {NbToastrService} from '@nebular/theme';
import {ConfigService} from '../utils/config.service';

@Injectable()
export class UploadService {

  constructor(
    private configService: ConfigService,
    private http: HttpClient,
    private toastrService: NbToastrService,
  ) {
  }

  /**
   *
   * @param signedUrls
   * @param files
   */
  uploadMultipleS3(signedUrls: Array<any>, files) {
    const filteredFiles = files.filter(file => {
      return file instanceof File || file instanceof Blob;
    });

    for (const signedUrl of signedUrls) {
      for (const file of filteredFiles) {
        if (file.name !== signedUrl.name) {
          continue;
        }

        this.uploadS3(signedUrl.url, signedUrl.fullPath, file);
      }
    }
  }

  imageProcess(fullPath: string, file: File) {
    const param = {
      path: fullPath,
      type: file.type,
    };
    const requestUrl = this.configService.getConfig('upload.url') + '/multitenant/image/upload';

    this.http.post<any>(requestUrl, param)
      .toPromise()
      .then(res => {
        this.toastrService.success(file.name, 'File success to upload');
      })
      .catch(err => {
          // console.log(err);
          this.toastrService.warning(file.name, 'File failed to upload');
        },
      );
  }

  /**
   *
   * @param signedUrl
   * @param file
   */
  uploadS3(signedUrl: string, path: string, file: File) {
    this.http.put<any>(signedUrl, file)
      .toPromise()
      .then(res => {
        this.imageProcess(path, file);
        // this.toastrService.success(file.name, 'File success to upload');
      })
      .catch(err => {
        // console.log(err);
        this.toastrService.warning(file.name, 'File failed to upload');
      });
  }

  async uploadS3Sync(signedUrl: string, file: File, hideNotification = false) {
    let isSuccess = false;
    const options = { headers: { 'Content-Type': file.type, 'x-amz-acl': 'public-read' } };

    await this.http.put<any>(signedUrl, file, options)
      .toPromise()
      .then(res => {
        if (!hideNotification) {
          this.toastrService.success(file.name, 'File success to upload');
          isSuccess = true;
        }
      })
      .catch(err => {
        // console.log(err);
        if (!hideNotification) {
          this.toastrService.warning(file.name, 'File failed to upload');
          isSuccess = false;
        }
      });

    return isSuccess;
  }
}
