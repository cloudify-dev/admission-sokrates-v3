import { Component, OnInit, ViewChild } from '@angular/core';
import {DropzoneComponent, DropzoneConfigInterface} from 'ngx-dropzone-wrapper';
import { FormControl, FormGroup } from '@angular/forms';

interface PreviewDataModel {
  list?: any;
  show: boolean;
  error: boolean;
  errorList: Array<string>;
}

@Component({
  selector: 'skr-attendance-daily-by-admin-upload',
  templateUrl: './daily-by-admin-upload.component.html',
  styleUrls: ['./daily-by-admin-upload.component.scss'],
})
export class AttendanceDailyByAdminUploadComponent implements OnInit {
  @ViewChild('dropzoneComponent') public dropzoneComponent: DropzoneComponent;
  heading = 'Upload Attendance';
  loading = [
    false,
    false,
  ];

  preview: PreviewDataModel = {
    show: false,
    error: false,
    errorList: [],
  };

  private filesControl = new FormControl(null);

  dropzoneConfig: DropzoneConfigInterface = {
    url: 'ypii.api.sokrates.xyz',
    acceptedFiles: 'application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    maxFiles: 1,
    parallelUploads: 1,
    autoProcessQueue: true,
    headers: {
      'Authorization': 'Bearer ',
      'Accept': 'multipart/form-data',
      'Content-Type': null,
    },
  };

  constructor(
  ) {
  }

  ngOnInit() {}

  onDownloadTemplate() {
  }

  onInputFile($event: File) {
    if (!$event) {
      return;
    }
    this.filesControl.setValue($event);
  }

  public clear(): void {
    this.filesControl.setValue([]);
  }

  onUploadSuccess($event) {
    const res = $event[1];
    if (res['error'] === 0) {
      this.preview = $event[1]['result']['data'];
    } else {
      this.onUploadError($event);
    }
  }

  onUploadError($event) {
    this.dropzoneComponent.directiveRef.reset(true);
    this.onResetInput();
  }

  onResetInput() {
    this.clear();

    this.preview = {
      show: false,
      error: false,
      errorList: [],
    };
  }

  uploadData() {

  }
}
