import Swal from 'sweetalert2';
import {NbToastrService} from '@nebular/theme';
import {FileService} from '../api/file.service';
import {UploadService} from '../api/upload.service';

export const FILE_SIZE = 10485760;
export const VIDEO_SIZE = 104857600;

/**
 *
 * @param file
 * @param typesAllowed
 */
export const validationFileExtension = async (file: File, typesAllowed: Array<string>): Promise<boolean> => {
  return new Promise(resolve => {
    let isFileWrong = null;
    const fileName = file.name;
    const filetype = file.type;
    let types = [];
    let match = true;
    const fileReader = new FileReader();

    fileReader.onloadend = (e) => {
      // @ts-ignore
      const arr = (new Uint8Array(e.target.result)).subarray(0, 4);
      let header = '';
      for (let i = 0; i < arr.length; i++) {
        header += arr[i].toString(16);
      }

      switch (header) {
        case '89504e47':
          types = ['image/png'];
          break;
        case '47494638':
          types = ['image/gif'];
          break;
        case 'ffd8ffe0':
        case 'ffd8ffe1':
        case 'ffd8ffe2':
          types = ['image/jpeg'];
          break;
        case '00018':
          types = ['video/mp4'];
          break;
        case '52494646':
          types = ['video/avi'];
          break;
        case '00014':
          types = ['video/quicktime'];
          break;
        case '1a45dfa3':
          types = ['video/x-matroska'];
          break;
        case '001ba':
          types = ['video/mpeg'];
          break;
        case 'fffb824':
        case '4944334':
          types = ['audio/mpeg'];
          break;
        case '0001c':
          types = ['audio/x-m4a'];
          break;
        case '52494646':
          types = ['audio/wav'];
          break;
        case 'fff15080':
          types = ['audio/vnd.dlna.adts'];
          break;
        case '25504446':
          types = ['application/pdf'];
          break;
        case '504b34':
          types = ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/msword', 'application/vnd.openxmlformats-officedocument.presentationml.presentation'];
          break;
        case '44617461':
        case '6f6e4164':
        case '54756761':
        case '68747470':
          types = ['text/plain'];
          break;
        case '504b34':
          types = ['application/x-zip-compressed'];
          break;
      }

      if (file.type !== 'text/plain') {
        match = false;
        for (const type of types) {
          if (file.type === type) {
            match = true;
            break;
          }
        }
      } else {
        match = true;
      }

      if (!match) {
        isFileWrong = true;
      } else {
        isFileWrong = true;
        for (const typeAllowed of typesAllowed) {
          if (filetype === typeAllowed) {
            isFileWrong = false;
            break;
          }
        }
      }

      if (isFileWrong) {
        popUpFileExtensionInvalid();
      }

      resolve(isFileWrong);
    };

    fileReader.readAsArrayBuffer(file);
  });
};

export const popUpFileTooLarge = () => {
  Swal.fire({
    icon: 'error',
    title: `FILE TOO LARGE`,
    html: `FILE IS BIGGER THAN ALLOWED`,
    showConfirmButton: false,
    showCancelButton: false,
  });
};

export const popUpFileExtensionInvalid = () => {
  Swal.fire({
    icon: 'error',
    title: `FILE INVALID`,
    html: `FILE IS NOT ALLOWED/INVALID`,
    showConfirmButton: false,
    showCancelButton: false,
  });
};

export const validateFiles = async (files: File[], allowedFileTypes: Array<string>, fileSize = FILE_SIZE, videoSize = VIDEO_SIZE) => {
  for (const file of files) {
    // Validate File Size
    const size = file.size;
    if (file.type.includes('video')) {
      if (size > videoSize) {
        popUpFileTooLarge();
        return false;
      }
    } else {
      if (size > fileSize) {
        popUpFileTooLarge();
        return false;
      }
    }

    // Validate File Type
    const isFileTypeWrong = await validationFileExtension(file, allowedFileTypes);
    if (isFileTypeWrong) {
      return false;
    }
  }

  return true;
};

export const uploadFiles = async (files: File[], path: string, fileService: FileService, uploadService: UploadService, showLoadingPopUp = true) => {
  if (showLoadingPopUp) {
    Swal.fire({
      title: 'Uploading Files',
      showConfirmButton: false,
      showCancelButton: false,
      allowOutsideClick: false,
    });
    Swal.showLoading();
  }

  const uploadedFiles = [];
  try {
    for (const file of files) {
      const res = await uploadFile(file, path, fileService, uploadService);
      const uploadedFile = {
        name: res['name'],
        type: res['type'],
        path: res['path'],
        url: res['url'],
        status: res['status'],
      };

      uploadedFiles.push(uploadedFile);
    }
  } catch (e) {
    // console.log(e);
  } finally {
    Swal.close();
  }

  return uploadedFiles;
};

export const uploadFile = async (file: File, path: string, fileService: FileService, uploadService: UploadService) => {
  return new Promise(async (resolve, reject) => {
    const value = {
      name: file.name,
      type: file.type,
      path: path,
    };
    await fileService.getFilesSignedUrls(value)
      .subscribe(async response => {
        file['url'] = response.data.url.substring(0, response.data.url.search(/\?/));
        file['path'] = response.data.path;
        file['status'] = await uploadService.uploadS3Sync(response.data.url, file);

        resolve(file);
      }, error => {
        file['status'] = false;
        resolve(file);
      });
  });
};

export const compressAndUploadImage = async (file: any, fileService: FileService, toastr: NbToastrService, heading: string) => {
  return new Promise((resolve, reject) => {
    fileService.compressImage(file).subscribe(async (response: any) => {
        if (+response.status === 200) {
          const compressedImage = response.data;
          toastr.success('[' + heading + '] ', 'Image Succcessfully Uploaded');
          resolve(compressedImage);
        } else {
          toastr.warning('[' + heading + '] ' + response.message, 'Invalid Response');
          reject(response.message);
        }
      },
      error => {
        toastr.warning('[' + heading + '] Cannot access server endpoint!', 'Connection Error');
        reject('Cannot access server endpoint');
      });
  });
};

export const loopingCompressImage = async (files: any[], fileService: FileService, toastr: NbToastrService, heading: string, module: string) => {
  const promises = files.map(async (productFile: any) => {
    const formData = new FormData();
    formData.append('image', productFile.file, productFile.file.name);
    formData.append('service', 'admission');
    formData.append('module', module);

    const compressedImage = await compressAndUploadImage(formData, fileService, toastr, heading) as any;

    return compressedImage;
  });

  const productFilesUploaded = await Promise.all(promises);
  return productFilesUploaded;
};

export const pureImageFileTypes = [
  'image/png',
  'image/jpg',
  'image/jpeg',
];

export const pureImageFileExtensions = [
  'png',
  'jpg',
  'jpeg',
];

export const imageFileTypes = [
  'image/png',
  'image/gif',
  'image/jpeg',
];

export const imageFileExtensions = [
  'png',
  'gif',
  'jpeg',
];

export const videoFileTypes = [
  'video/mp4',
  'video/avi',
  'video/quicktime',
  'video/x-matroska',
  'video/mpeg',
  'video/mov',
];

export const videoFileExtensions = [
  'mp4',
  'avi',
  'mov',
];

export const audioFileTypes = [
  'audio/mpeg',
  'audio/x-m4a',
  'audio/wav',
  'audio/vnd.dlna.adts',
];

export const audioFileExtensions = [
  'mp3',
  'm4a',
  'wav',
];

export const pdfFileTypes = [
  'application/pdf',
];

export const pdfFileExtensions = [
  'pdf',
];

export const officeFileTypes = [
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'application/vnd.ms-powerpoint',
];

export const officeFileExtensions = [
  'doc',
  'docx',
  'xls',
  'xlsx',
  'ppt',
  'pptx',
];

export const textFileTypes = [
  'text/plain',
];

export const textFileExtensions = [
  'txt',
];

export const compressedFileTypes = [
  'application/x-zip-compressed',
];

export const compressedFileExtensions = [
  'zip',
];
// TRIGGER
