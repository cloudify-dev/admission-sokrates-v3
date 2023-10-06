import { Component, OnInit, ViewChild, ChangeDetectorRef } from '@angular/core';
import {DropzoneComponent, DropzoneConfigInterface} from 'ngx-dropzone-wrapper';
import { FormControl, FormGroup } from '@angular/forms';
import {AttendanceService} from '../../../../@core/api/attendance.service';
import { saveAs } from 'file-saver';
import {ApiService} from '../../../../@core/api/api.service';
import {HttpClient} from '@angular/common/http';
import {ConfigService} from '../../../../@core/utils/config.service';
import * as XLSX from 'ts-xlsx';
import {NbToastrService} from '@nebular/theme';
import {ActivatedRoute, Router} from '@angular/router';


interface PreviewDataModel {
  list?: any;
  show: boolean;
  error: boolean;
  errorList: Array<string>;
}

@Component({
  selector: 'skr-teacher-attendance-upload',
  templateUrl: './teacher-attendance-upload.component.html',
  styleUrls: ['./teacher-attendance-upload.component.scss'],
})
export class TeacherAttendanceUploadComponent implements OnInit {
  @ViewChild('dropzoneComponent') public dropzoneComponent: DropzoneComponent;
  heading = 'Upload Attendance';
  loading = false;

  preview: PreviewDataModel = {
    show: false,
    error: false,
    errorList: [],
  };
  filename: string;
  arrayBuffer: any;
  file: File;
  dataPreview: any = [];
  dataPreviewLength: number;
  error = false;

  private filesControl = new FormControl(null);

  // dropzoneConfig: DropzoneConfigInterface = {
  //   url: 'ypii.api.sokrates.xyz',
  //   acceptedFiles: 'application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  //   maxFiles: 1,
  //   parallelUploads: 1,
  //   autoProcessQueue: true,
  //   headers: {
  //     'Authorization': 'Bearer ',
  //     'Accept': 'multipart/form-data',
  //     'Content-Type': null,
  //   },
  // };

  constructor(
      private attendanceService: AttendanceService,
      private ref: ChangeDetectorRef,
      private apiService: ApiService,
      private http: HttpClient,
      private router: Router,
      private toastr: NbToastrService,
      private route: ActivatedRoute,


  ) {
    this.dataPreviewLength = this.dataPreview.length;

  }

  ngOnInit() {}
    onDownloadTemplate() {
        const url = this.apiService.configService.config.api.url;
        window.open(`http://${url}/attendance/v1/teacher-attendance/download-template-upload-excel`, '_blank');
        // this.attendanceService.downloadTemplateExcel()
        //   .subscribe((response) => {
        //       // console.log("Are we getting here?", response); // not able to get here
        //       // let url = window.URL.createObjectURL(response.data);
        //       // window.URL.revokeObjectURL(url);
        //       // this.ref.detectChanges();
        //   }, error => {
        //   });
    }

    onFileSelected(event) {
        this.file = event.target.files[0];

        if (this.file) {
            this.filename = this.file.name;
            const fileReader = new FileReader();
            fileReader.onload = (e) => {
                this.arrayBuffer = fileReader.result;
                const data = new Uint8Array(this.arrayBuffer);
                const arr = new Array();
                for ( let i = 0; i !== data.length; ++i ) arr[i] = String.fromCharCode(data[i]);
                const bstr = arr.join('');
                const workbook = XLSX.read(bstr, {type: 'binary'});
                const first_sheet_name = workbook.SheetNames[0];
                const worksheet = workbook.Sheets[first_sheet_name];
                this.dataPreview = XLSX.utils.sheet_to_json(worksheet, {raw: true});
                this.dataPreviewLength = this.dataPreview.length;

                this.ref.detectChanges();
            };
            fileReader.readAsArrayBuffer(this.file);

            this.ref.detectChanges();

            // const formData = new FormData();

            // formData.append("file", file);
            // console.log(formData);

            // const upload$ = this.http.post('http://localhost:3000/attendance/v1/teacher-attendance/read-file-upload', formData);
            // upload$.subscribe();
            // console.log(upload$);
        }
    }

    save() {
        this.error = null;
        this.loading = true;
        this.ref.detectChanges();
        this.attendanceService.createTeacherAttendance({items: this.dataPreview, is_upload: true})
        .subscribe(res => {
          if (res.status) {
            this.toastr.success('Data Saved', 'Attendance');

            this.loading = false;
            this.ref.detectChanges();

            this.router.navigate(['.'], {relativeTo: this.route.parent});
          } else {
            this.error = res.message;
            this.loading = false;
            this.ref.detectChanges();
          }
        }, err => {
            this.loading = false;
            this.ref.detectChanges();
        });
    }

  // onInputFile($event: File) {
  //   if (!$event) {
  //     return;
  //   }
  //   this.filesControl.setValue($event);
  // }

  // public clear(): void {
  //   this.filesControl.setValue([]);
  // }

  // onUploadSuccess($event) {
  //   const res = $event[1];
  //   if (res['error'] === 0) {
  //     this.preview = $event[1]['result']['data'];
  //   } else {
  //     this.onUploadError($event);
  //   }
  // }

  // onUploadError($event) {
  //   this.dropzoneComponent.directiveRef.reset(true);
  //   this.onResetInput();
  // }

  // onResetInput() {
  //   this.clear();

  //   this.preview = {
  //     show: false,
  //     error: false,
  //     errorList: [],
  //   };
  // }

  // uploadData() {

  // }
}
