import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ApiModel} from '../../../../@core/data/api';
import {code} from '../../../../@core/data/code';
import {SchoolGalleryService} from '../../../../@core/api/school-gallery.service';
import {SchoolGalleryNewsletterModel} from '../../../../@core/data/school-gallery-newsletter';
import {NbDateService, NbToastrService} from '@nebular/theme';
import * as moment from 'moment';
import {FileService} from '../../../../@core/utils/file.service';


@Component({
    selector: 'skr-gallery-newsletter-edit',
    templateUrl: './gallery-newsletter-edit.component.html',
    styleUrls: ['./gallery-newsletter-edit.component.scss'],
  })
  export class GalleryNewsletterEditComponent implements OnInit {

  detail: SchoolGalleryNewsletterModel;

  school_level = [
    {
      'school_level_id' : 1,
      'school_level_name' : 'name',
    },
    {
      'school_level_id' : 2,
      'school_level_name' : 'jeff',
    },
  ];

  year_level = [
    {
      'year_level_id': 1,
      'year_level_name': 'asep',
    },
    {
      'year_level_id': 2,
      'year_level_name': 'blue',
    },
  ];

  loading = {
    save: false,
    upload: false,
    get_detail: false,
  };

  form: FormGroup;
  newsletterId = null;
  error = null;
  min: Date;
  publishDate = null;
  endDate = null;
  showInput: boolean = false;
  file = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private schoolGalleryService: SchoolGalleryService,
    private toastr: NbToastrService,
    private dateService: NbDateService<Date>,
    private ref: ChangeDetectorRef,
    private fileService: FileService,
  ) {
    this.min = this.dateService.addMonth(this.dateService.today(), 0);
  }

  ngOnInit() {
    this.initForm();
    this.getParams();
  }

  initForm(): void {
    this.form = new FormGroup({
      school_level_id: new FormControl(null, Validators.required),
      school_location_id: new FormControl(null, Validators.required),
      year_level_id: new FormControl(null, Validators.required),
      newsletters_title: new FormControl(null, Validators.required),
      publish_date: new FormControl(null, Validators.required),
      end_date: new FormControl(null, Validators.required),
      newsletters_pathfile: new FormControl(null),
      is_pdf_changed: new FormControl(false),
      attachments: new FormControl(null),
    });
  }

  getParams(): void {
    this.route.params
      .subscribe(params => {
        this.newsletterId = params.newsletter_id;
        this.getDetail();
      });
  }

  getDetail(): void {
    this.loading.get_detail = true;
    this.schoolGalleryService
      .newsletterDetail(this.newsletterId)
      .subscribe((response: ApiModel<SchoolGalleryNewsletterModel>) => {
        if (response.status) {
          this.detail = response.data;
          this.form.patchValue({
            school_level_id: +this.detail.school_level_id,
            school_location_id: +this.detail.school_location_id,
            year_level_id: +this.detail.year_level_id,
            newsletters_title: this.detail.newsletters_title,
            publish_date: this.detail.publish_date,
            end_date: this.detail.end_date,
            newsletters_pathfile: this.detail.newsletters_pathfile,
          });
          this.publishDate = this.detail.publish_date ? moment(new Date(this.detail.publish_date)).format('MMM DD, YYYY') : null;
          this.endDate = this.detail.end_date ? moment(new Date(this.detail.end_date)).format('MMM DD, YYYY') : null;
          this.file = this.detail.newsletters_pathfile;
          this.file = this.file.split('/').pop();
          this.onChangeFile();
        } else {
          this.error = response.message;
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading.get_detail = false;
        this.ref.detectChanges();
      }, (error) => {
        this.error = code.error.internal_server_error;
        this.loading.get_detail = false;
        this.toastr.danger(this.error, code.error.error);
        this.ref.detectChanges();
      });
  }

  onChangeSchoolLevel(item): void {
    this.form.controls['school_level_id'].markAsTouched();
    this.form.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.form.controls['school_location_id'].markAsTouched();
    this.form.controls['school_location_id'].setValue(item.school_location_id);
  }

  onChangeYearLevel(item): void {
    this.form.controls['year_level_id'].markAsTouched();
    this.form.controls['year_level_id'].setValue(item ? item.year_level_id : null);
  }

  onChangeStartDate(item): void {
    this.form.controls['publish_date'].setValue(moment(new Date(item)).toISOString());
  }

  onChangeEndDate(item): void {
    this.form.controls['end_date'].setValue(moment(new Date(item)).toISOString());
  }

  onChangeFile(): void {
    if (this.file) {
      this.showInput = false;
    } else {
      this.showInput = true;
    }
  }

  onRemoveFile(): void {
    this.form.controls['is_pdf_changed'].setValue(true);
    this.file = null;
    this.onChangeFile();
  }

  onFileChange(event): void {
    if (event.target.files.length > 0) {
      const name = event.target.files[0].name;
      const params = {name: name, type: event.target.files[0].type };
      this.form.controls['newsletters_pathfile'].setValue(params);
      this.file = event.target.files[0];
    }
  }

  async onSave() {
    this.loading.save = true;
    // console.log(this.form.value);

    if (this.form.controls['publish_date'].value) {
      const date1 = new Date(this.form.controls['publish_date'].value).setHours(23, 59, 59, 0);
      this.form.get('publish_date').setValue(moment(new Date(date1))['_i']);
    }

    if (this.form.controls['end_date'].value) {
      const date2 = new Date(this.form.controls['end_date'].value).setHours(23, 59, 59, 0);
      this.form.get('end_date').setValue(moment(new Date(date2))['_i']);
    }

    if (this.form.controls['is_pdf_changed'].value) {
      const attachment = await this.fileService.uploadFileS3(this.file, 'gallery/newsletters');

      if (!attachment) {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.save = false;
        return;
      }
      this.form.get('attachments').setValue(attachment);
    }

    this.schoolGalleryService.newsletterUpdate(this.newsletterId, this.form.value).subscribe(async (response: ApiModel<SchoolGalleryNewsletterModel>) => {
      if (response.status) {
        this.toastr.success('Newsletter Successfully Edited!', code.success.success);
        this.onCancel();
      } else {
        // console.log(response.message);
        this.error = response.message;
        this.toastr.danger(response.message, code.error.error);
      }
      this.loading.save = false;
      this.ref.detectChanges();
    }, (error) => {
      this.loading.save = false;
      this.error = code.error.internal_server_error;
      this.toastr.danger(this.error, code.error);
      this.ref.detectChanges();
    });
  }

  onCancel() {
    this.router.navigate([`../../`], {relativeTo: this.route});
  }
}
