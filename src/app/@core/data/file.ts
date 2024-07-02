export const validationFileExtension = async (file: File, typesAllowed: Array<string>) => {
  return new Promise((resolve) => {
    let isFileWrong = null;
    const fileName = file.name;
    const filetype = file.type;
    let types = [];
    let match = true;
    const fileReader = new FileReader();
    fileReader.onloadend = (e) => {
      // @ts-ignore
      const arr = new Uint8Array(e.target.result).subarray(0, 4);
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
          types = ['image/png'];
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
          types = [
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.presentationml.presentation',
            'application/vnd.ms-excel',
            'application/vnd.ms-powerpoint',
          ];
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
      resolve(isFileWrong);
    };

    fileReader.readAsArrayBuffer(file);
  });
};

export const imageFileTypes = ['image/png', 'image/gif', 'image/jpeg'];

export const digitalSignatureTypes = ['image/png'];

export const videoFileTypes = ['video/mp4', 'video/avi', 'video/quicktime', 'video/x-matroska', 'video/mpeg'];

export const audioFileTypes = ['audio/mpeg', 'audio/x-m4a', 'audio/wav', 'audio/vnd.dlna.adts'];

export const pdfFileTypes = ['application/pdf'];

export const officeFileTypes = [
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/msword',
  'application/vnd.ms-excel',
  'application/vnd.ms-powerpoint',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
];

export const textFileTypes = ['text/plain'];

export const compressedFileTypes = ['application/x-zip-compressed'];
// TRIGGER
