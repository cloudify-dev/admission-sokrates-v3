import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import * as moment from 'moment';
import {ActivatedRoute, Router} from '@angular/router';
import {NbDateService, NbDialogService, NbToastrService} from '@nebular/theme';
import {SchoolGalleryNewsletterModel} from '../../../../@core/data/school-gallery-newsletter';
import {ApiModel} from '../../../../@core/data/api';
import {code} from '../../../../@core/data/code';
import {SchoolGalleryService} from '../../../../@core/api/school-gallery.service';
import {FileService} from '../../../../@core/utils/file.service';
import {AcademicService} from '../../../../@core/api/academic.service';

@Component({
  selector: 'skr-gallery-newsletter-add',
  templateUrl: './gallery-newsletter-add.component.html',
  styleUrls: ['./gallery-newsletter-add.component.scss'],
})
export class GalleryNewsletterAddComponent implements OnInit {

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
      'year_level_ids': 1,
      'year_level_name': 'asep',
    },
    {
      'year_level_ids': 2,
      'year_level_name': 'blue',
    },
  ];

  form: FormGroup;
  min: Date;
  file = null;
  yearLevels = [];
  allYearLevelsChecked = false;


  loading = {
    save: false,
    upload: false,
    year_levels: false,
  };

  subscriber = {
    year_levels: null,
  };

  validation = {
    year_levels: false,
  };


  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private dialogService: NbDialogService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private schoolGalleryService: SchoolGalleryService,
    private dateService: NbDateService<Date>,
    private fileService: FileService,
    private academicService: AcademicService,
  ) {
    this.min = this.dateService.addMonth(this.dateService.today(), 0);
  }

  ngOnInit() {
    this.initForm();
  }

  initForm(): void {
    this.form = new FormGroup({
      school_level_id: new FormControl(null, Validators.required),
      school_location_id: new FormControl(null, Validators.required),
      year_level_ids: new FormControl([], Validators.required),
      newsletters_title: new FormControl(null, Validators.required),
      publish_date: new FormControl(null),
      end_date: new FormControl(null),
      newsletters_pathfile: new FormControl(null, Validators.required),
      attachments: new FormControl(null),
    });
  }

  onChangeSchoolLevel(item): void {
    this.form.controls['school_level_id'].markAsTouched();
    this.form.controls['school_level_id'].setValue(item.school_level_id);

    this.form.controls['school_location_id'].markAsTouched();
    this.form.controls['school_location_id'].setValue(item.school_location_id);

    this.form.controls['year_level_ids'].setValue([]);

    this.yearLevels = [];
    this.getFilteredRelationsYearLevels();
  }

  onChangeYearLevel(item): void {
    this.form.controls['year_level_ids'].markAsTouched();
    this.form.controls['year_level_ids'].setValue(item ? item.year_level_ids : null);
  }

  onChangeStartDate(item): void {
    this.form.controls['publish_date'].setValue(moment(new Date(item)).toISOString());
  }

  onChangeEndDate(item): void {
    this.form.controls['end_date'].setValue(moment(new Date(item)).toISOString());
  }

  onFileChange(event): void {
    if (event.target.files.length > 0) {
      const name = event.target.files[0].name;
      const params = {name: name, type: event.target.files[0].type };
      this.form.controls['newsletters_pathfile'].setValue(params);
      this.file = event.target.files[0];
    }
  }

  onCancel(): void {
    this.router.navigate([`../`], {relativeTo: this.route});
  }

  async onSave() {
    this.loading.save = true;

    if (this.form.controls['publish_date'].value) {
      const date1 = new Date(this.form.controls['publish_date'].value).setHours(23, 59, 59, 0);
      this.form.get('publish_date').setValue(moment(new Date(date1))['_i']);
    }

    if (this.form.controls['end_date'].value) {
      const date2 = new Date(this.form.controls['end_date'].value).setHours(23, 59, 59, 0);
      this.form.get('end_date').setValue(moment(new Date(date2))['_i']);
    }

    const attachment = await this.fileService.uploadFileS3(this.file, 'gallery/newsletters');

    if (!attachment) {
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.loading.save = false;
      return;
    }
    this.form.get('attachments').setValue(attachment);

    this.schoolGalleryService.newsletterAdd(this.form.value).subscribe(async (response: ApiModel<SchoolGalleryNewsletterModel>) => {
      if (response.status) {
          this.toastr.success('Newsletter Successfully Added!', code.success.success);
          this.onCancel();
      } else {
        this.toastr.danger(response.message, code.error.error);
      }
      this.loading.save = false;
    }, (error) => {
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.loading.save = false;
    });
  }

  onCheckAllYearLevel(item): void {
    this.yearLevels.forEach(i => i.is_checked = item);
    this.validateYearLevels();
  }

  onCheckYearLevel(item, index): void {
    this.yearLevels[index].is_checked = item;
    this.validateYearLevels();
  }

  validateYearLevels(): void {
    const valid = this.yearLevels.filter(i => i.is_checked).length;
    this.allYearLevelsChecked = valid === this.yearLevels.length;
    if (valid === 0) {
      this.validation.year_levels = false;
      return;
    }

    this.validation.year_levels = true;

    this.form.get('year_level_ids').setValue(this.yearLevels);
  }

  getFilteredRelationsYearLevels(): void {
    if (this.form.value.school_level_id !== null && this.form.value.academic_year !== null) {

      if (this.subscriber.year_levels) {
        this.subscriber.year_levels.unsubscribe();
      }

      this.loading.year_levels = true;
      this.subscriber.year_levels =
        this
          .academicService
          .getFilteredRelationsYearLevels({
            school_level_id: this.form.value.school_level_id,
            school_location_id: this.form.value.school_location_id,
            group_by_pathway: true,
            is_multiple_period: false,
          })
          .subscribe(res => {
            if (res.status) {
              this.yearLevels = res.data;
              for (const yearLevel of this.yearLevels) {
                yearLevel.is_checked = false;
              }
            } else {
              this.toastr.danger(res.message, code.error.error);
            }
            this.loading.year_levels = false;
            this.ref.detectChanges();
          }, err => {
            this.toastr.danger(code.error.internal_server_error, code.error.error);
            this.loading.year_levels = false;
            this.ref.detectChanges();
          });
    }
  }

}
