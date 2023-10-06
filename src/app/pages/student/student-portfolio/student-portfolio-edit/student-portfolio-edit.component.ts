import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import * as moment from 'moment';
import {NbToastrService} from '@nebular/theme';
import { SelectionType } from '@swimlane/ngx-datatable';
import {ActivatedRoute, Router} from '@angular/router';
import {code} from '../../../../@core/data/code';
import {StudentService} from '../../../../@core/api/student.service';
import {FileService} from '../../../../@core/utils/file.service';
import {ApiModel} from '../../../../@core/data/api';
import {DomSanitizer} from '@angular/platform-browser';


@Component({
  selector: 'skr-student-portfolio-edit',
  templateUrl: './student-portfolio-edit.component.html',
  styleUrls: ['./student-portfolio-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentPortfolioEditComponent implements OnInit {
  students = null;
  file = null;
  s3url: any = null;
  attachment = [];
  photos: File[] = [];
  selected = [];
  portfolioId = null;
  showPublish: boolean = false;


  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private studentService: StudentService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private fileService: FileService,
    private sanitizer: DomSanitizer,
  ) {
  }

  ngOnInit(): void {
    this.initForm();
    this.getParams();
  }

  form: FormGroup;

  loading = {
    getStudent: false,
    save: false,
    upload: false,
    get_detail: false,
  };

  isDisabled = {
    getStudent: false,
  };

  subscriber: any;
  data: any;
  studentChecked = false;
  studentId = null;
  detail = null;
  academicYearandPeriod = null;
  error = null;
  activityDate = null;
  publishDate = null;

  deleted = [];
  newattachment = [];

  addLink = false;

  imageSrc: any;

  getParams(): void {
    this.route.params
      .subscribe(params => {
        this.studentId = params.album_id;
        this.getFormat();
      });
  }

  getFormat(): void {
    this.loading.get_detail = true;
    this.studentService.getStudentPortfolioDetail(this.studentId).subscribe((response: ApiModel<any>) => {
      let portfolioId;
      if (response.status) {
        this.detail = response.data;
        portfolioId = this.detail.portfolio_id;
        for (const photo of this.detail.studentPortfolio.photos) {
          this.onGetAttachments().push(this.onPushAttachmentsExisting(photo));
        }

        this.form.patchValue({
          academic_year: this.detail.academicYearandPeriod.academic_year,
          period_id: this.detail.academicYearandPeriod.period_id,
          class_id: this.detail.studentPortfolio.class_id,
          class_name: this.detail.academicYearandPeriod.class_name,
          subject_id: this.detail.subejct_id,
          subject_name: this.detail.subjectName.subject_name,
          student_name: this.detail.studentPortfolio.student_name,
          activity_name: this.detail.studentPortfolio.activity_title,
          portfolio_id: this.detail.studentPortfolio.portfolio_id,
          description: this.detail.studentPortfolio.description,
        });
        this.activityDate = moment(new Date(this.detail.studentPortfolio.activity_date)).format('MMM DD, YYYY');
        this.publishDate = moment(new Date(this.detail.studentPortfolio.publish_date)).format('MMM DD, YYYY');
        this.ref.detectChanges();
      } else {
        this.error = response.message;
        this.toastr.danger(response.message, code.error.error);
      }
      this.loading.get_detail = false;
    }, (error) => {
      this.error = code.error.internal_server_error;
      this.loading.get_detail = false;
      this.toastr.danger(this.error, code.error.error);
    });
  }

  initForm(): void {
    this.form = new FormGroup({
      'academic_year': new FormControl({value: null, disabled: true}, Validators.required),
      'academic_calendar_id': new FormControl(null, Validators.required),
      'period_id': new FormControl(null, Validators.required),
      'school_location_id': new FormControl(null, Validators.required),
      'school_level_id': new FormControl(null, Validators.required),
      'year_level_id': new FormControl(null, Validators.required),
      'pathway_id': new FormControl(null, Validators.required),
      'class_id': new FormControl(null, Validators.required),
      'class_name': new FormControl({value: null, disabled: true}, Validators.required),
      'subject_id': new FormControl(null, Validators.required),
      'subject_name': new FormControl({value: null, disabled: true}, Validators.required),
      'description': new FormControl(null, Validators.required),
      'activity_name': new FormControl(null, Validators.required),
      'activity_date': new FormControl(null, Validators.required),
      'student_name': new FormControl({value: null, disabled: true}, Validators.required),
      'published': new FormControl(false),
      'publish_date': new FormControl(null),
      'portfolio_id': new FormControl(null),
      'temp': new FormControl(null),
      'deleted': new FormControl([], null),
      'attachment': new FormArray([]),
    });
  }

  onChangeLink(item: any) {
    this.form.controls['temp'].setValue(item.target.value);
  }

  onGetAttachments(): FormArray {
    return this.form.controls['attachment'] as FormArray;
  }

  onGetAttachment(attachmentIndex: number): FormArray {
    return this.onGetAttachments().at(attachmentIndex) as FormArray;
  }


  onPushAttachmentsExisting(photo = null): FormGroup {
    if (photo.attachment_file_type === null) {
      photo.attachmentType = false;
    } else {
      photo.attachmentType = true;
    }
    return new FormGroup({
      portfolio_attachment_id: new FormControl(photo ? photo.portfolio_attachment_id : null), // ini nanti pake Validators.required
      photo: new FormControl(photo ? photo.attachmentType : null),
      newAttachment: new FormControl(false),
      attachment_url: new FormControl(photo ? photo.attachment_url : null),
      file: new FormControl(null),
    });
  }

  onPushAttachments(type = null, newAttachment = true, link = null): FormGroup {
    return new FormGroup({
      portfolio_attachment_id: new FormControl( null), // ini nanti pake Validators.required
      photo: new FormControl(type),
      newAttachment: new FormControl(newAttachment),
      attachment_url: new FormControl(link ? link : null),
      file: new FormControl(null),
    });
  }

  onPushAttachmentsPhoto(type = null, newAttachment = true, file = null): FormGroup {
    return new FormGroup({
      portfolio_attachment_id: new FormControl( null),
      photo: new FormControl(type),
      newAttachment: new FormControl(newAttachment),
      attachment_url: new FormControl(file ? this.sanitizer.bypassSecurityTrustResourceUrl(file.tempURL) : null),
      file: new FormControl(file ? file : null),
    });
  }

  onClickAddLinkToggle(): void {
    if (this.addLink === false) {
      this.addLink = true;
    } else if (this.addLink === true) {
      this.addLink = false;
    }
  }
  onClickAddNewLink(link: any): void {
    this.onGetAttachments().push(this.onPushAttachments(false, true, link));
    this.onClickAddLinkToggle();
  }

  onChangeActivityDate(item): void {
    this.form.controls['activity_date'].setValue(moment(new Date(item)).toISOString());
  }

  onChangePublishDate(item): void {
    this.form.controls['publish_date'].setValue(moment(new Date(item)).toISOString());
  }

  onChangeActivityDescription(item) {
    this.form.controls['description'].markAsTouched();
    this.form.controls['description'].setValue(item.target.value);
  }


  onFileChange(event: any): void {
    if (event.target.files.length > 0) {
      const name = event.target.files[0].name;
      const params = {name: name, type: event.target.files[0].type };
      this.photos.push(event.target.files[0]);
      this.onGetAttachments().push(this.onPushAttachmentsPhoto(true, true, params));
    }
  }

  onChangeActivityName(item) {
    this.form.controls['activity_name'].setValue(item.target.value);
  }

  onChangeStudentName(item) {
    this.form.controls['student_name'].setValue(item);
  }

  onSelect(item) {
    for (const i in this.students) {
      if (this.students[i]) {
        let changed = false;
        for (const selected of item.selected) {
          if (selected.student_id === this.students[i].student_id) {
            this.students[i].checked = true;
            changed = true;
          }
        }
        if (changed === false) {
          this.students[i].checked = false;
        }
      }
    }


    for (const i in this.students) {
      if (this.students[i].checked !== true) {
        this.students[i].checked = false;
      }
    }
  }

  showPublishDate() {
    if (this.showPublish === false) {
      this.showPublish = true;
    } else if (this.showPublish === true) {
      this.showPublish = false;
    }
  }

  onCancel() {
    this.router.navigate([`../../list`], {relativeTo: this.route});
  }

  onClickRemoveAttachment(attachmentIndex: number): void {
    this.onGetAttachments().removeAt(attachmentIndex);
  }


  onRemoveFile(item, index) {
    this.deleted.push(this.onGetAttachment(index).value);
    this.onClickRemoveAttachment(index);
    this.attachment.splice(index);
    this.form.controls['deleted'].setValue(this.deleted);
  }

  async onSubmit() {
    this.loading.save = true;
    if (this.form.controls['publish_date'].value) {
      const date1 = new Date(this.form.controls['publish_date'].value).setHours(23, 59, 59, 0);
      this.form.get('publish_date').setValue(moment(new Date(date1))['_i']);
      this.form.controls['published'].setValue(true);

    }

    if (this.form.controls['activity_date'].value) {
      const date1 = new Date(this.form.controls['activity_date'].value).setHours(23, 59, 59, 0);
      this.form.get('activity_date').setValue(moment(new Date(date1))['_i']);
    }

    const toast = this.toastr.info(code.info.running_in_background, 'Uploading Attachments', {
      destroyByClick: false,
      duration: 0,
      icon: 'square',
      toastClass: 'bg-none',
      hasIcon: true,
    });
    let isError = false;
    try {
      for (let i = 0; i < this.photos.length; i++) {
        if (this.photos[i] !== undefined && this.photos[i] !== null) {
          // console.log(this.photos[i]);
          this.students[i].path = await this.fileService.uploadFileS3(this.photos[i], 'portfolio');
        }
      }
      for (let i = 0; i < this.photos.length; i++) {
        this.form.get('path')[i].setValue(this.s3url[i]);
      }
    } catch (e) {
      isError = true;
      this.loading.upload = false;
      toast.close();
      this.toastr.danger(code.error.file_upload_error, code.error.error);
    }

    this.studentService.updateStudentPortfolio(this.form.value, this.form.get('portfolio_id').value).subscribe(response => {
      if (response.status) {
        if (!isError) {
          toast.close();
          this.toastr.success('Portfolio Successfully Edited!', code.success.success);
          this.onCancel();
        }
      } else {
        this.toastr.danger(response.message, code.error.error);
      }
      this.loading.save = false;
    }, error => {
      this.loading.getStudent = false;
      this.toastr.danger(error);
      this.ref.detectChanges();
    });
  }
}
