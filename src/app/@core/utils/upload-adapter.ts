import Swal from 'sweetalert2';
import { FileService } from './file.service';
import {ConfigService} from '../utils/config.service';
import {LocalStorageService} from '../utils/local-storage.service';

export class UploadAdapter {
  public loader: any;
  public url: string;
  public xhr: XMLHttpRequest;
  public token: string;
  public path: string;
  words: string;

  constructor(
    loader,
    path,
    private fileService: FileService,
    private configService: ConfigService,
    private localStorageService: LocalStorageService,
  ) {
    this.loader = loader;
    this.path = path;
    this.url = this.configService.getApiUrl('file', '/image-upload/v1');
    // this.token = 'Bearer ' + this.localStorageService.getItem(ConfigService.localStorage.token);
    this.getToken();
  }

  async getToken() {
    const token = await this.localStorageService.getItem(ConfigService.localStorage.token)
      .toPromise();
    this.token = `Bearer ${token}`;
  }

  upload() {
    return new Promise(async (resolve, reject) => {
      this.loader.file.then((file) => {
        this._initRequest();
        this._initListeners(resolve, reject, file);
        this._sendRequest(file);
      });
    });
  }

  abort() {
    if (this.xhr) {
      this.xhr.abort();
    }
  }

  _initRequest() {
    const xhr = (this.xhr = new XMLHttpRequest());
    xhr.open('POST', this.url, true);

    // change "Authorization" header with your header
    xhr.setRequestHeader('Authorization', this.token);

    xhr.responseType = 'json';
  }

  _initListeners(resolve, reject, file) {
    const xhr = this.xhr;
    const loader = this.loader;
    const genericErrorText = 'Couldn\'t upload file:' + ` ${file.name}.`;

    xhr.addEventListener('error', () => reject(genericErrorText));
    xhr.addEventListener('abort', () => reject());

    xhr.addEventListener('load', async () => {
      const response = xhr.response;

      if (!response || response.error) {
        return reject(
          response && response.error ? response.error.message : genericErrorText,
        );
      }

      await this.fileService.uploadS3Sync(response.data.url, file);

      const url = response.data.url.substring(0, response.data.url.search(/\?/));

      setTimeout(() => {
        Swal.close();
        resolve({
          default: url,
        });
      }, 1000);
    });

    if (xhr.upload) {
      xhr.upload.addEventListener('progress', (evt) => {
        if (evt.lengthComputable) {
          loader.uploadTotal = evt.total;
          loader.uploaded = evt.loaded;
        }
      });
    }
  }

  _sendRequest(file) {
    Swal.fire({
      title: `Uploading ${file.name}`,
      allowOutsideClick: false,
      showCancelButton: false,
      showConfirmButton: false,
    });
    Swal.showLoading();

    const test = {
      name: file.name,
      type: file.type,
      path: this.path,
    };

    this.xhr.send(JSON.stringify(test));
  }
}
