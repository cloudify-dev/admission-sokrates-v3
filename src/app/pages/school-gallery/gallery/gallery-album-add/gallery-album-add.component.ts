import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {NbDialogService, NbToastrService, NbDateService} from '@nebular/theme';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {SchoolGalleryAlbumModel} from '../../../../@core/data/school-gallery-album';
import {SchoolGalleryService} from '../../../../@core/api/school-gallery.service';
import {code} from '../../../../@core/data/code';
import {ApiModel} from '../../../../@core/data/api';
import * as moment from 'moment';
import {FileService} from '../../../../@core/utils/file.service';
import {AcademicService} from '../../../../@core/api/academic.service';


@Component({
  selector: 'skr-gallery-album-add',
  templateUrl: './gallery-album-add.component.html',
  styleUrls: ['./gallery-album-add.component.scss'],
})
export class GalleryAlbumAddComponent implements OnInit {

  school_level = [];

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
  showDashboard: boolean = false;
  showGallery: boolean = false;
  photos: File[] = [];
  images = [];
  min: Date;

  yearLevels = [];
  allYearLevelsChecked = false;

  loading = {
    save: false,
    upload: false,
    get_school_level: false,
    year_levels: false,
  };

  subscriber = {
    get_school_level: null,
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
      album_name: new FormControl(null, Validators.required),
      album_description: new FormControl(null, Validators.required),
      published_on_dashboard: new FormControl(false),
      dashboard_publish_date: new FormControl(null),
      dashboard_end_date: new FormControl(null),
      published_on_gallery: new FormControl(false),
      gallery_publish_date: new FormControl(null),
      gallery_end_date: new FormControl(null),
      photos: new FormControl(null, Validators.required),
      attachments: new FormControl(null),
    });
  }

  showDashboardToggle() {
    if (this.showDashboard === false) {
      this.showDashboard = true;
    } else if (this.showDashboard === true) {
      this.showDashboard = false;
    }
  }

  showGalleryToggle() {
    if (this.showGallery === false) {
      this.showGallery = true;
    } else if (this.showGallery === true) {
      this.showGallery = false;
    }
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

  onCancel(): void {
    this.router.navigate([`../`], {relativeTo: this.route});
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
    this.form.controls['year_level_ids'].setValue(item.year_level_ids);
  }

  onChangeStartDateDashboard(item): void {
    this.form.controls['dashboard_publish_date'].setValue(moment(new Date(item)).toISOString());
  }

  onChangeEndDateDashboard(item): void {
    this.form.controls['dashboard_end_date'].setValue(moment(new Date(item)).toISOString());
  }

  onChangeStartDateGallery(item): void {
    this.form.controls['gallery_publish_date'].setValue(moment(new Date(item)).toISOString());
  }

  onChangeEndDateGallery(item): void {
    this.form.controls['gallery_end_date'].setValue(moment(new Date(item)).toISOString());
  }

  onSelect(event) {
    for (let i = 0; i < event.addedFiles.length; i++) {
      const name = event.addedFiles[i].name;
      const params = {gallery_photo_pathfile: {name: name, type: event.addedFiles[i].type}};
      this.images.push(params);
      this.form.controls['photos'].setValue(this.images);
    }
    this.photos.push(...event.addedFiles);
    setTimeout(() => {
      this.ref.detectChanges();
    }, 150);
  }

  onRemove(event) {
    this.photos.splice(this.photos.indexOf(event), 1);
  }

  async onSave() {
    this.loading.save = true;

    if (this.form.controls['dashboard_publish_date'].value && this.form.controls['published_on_dashboard'].value === true) {
      const date1 = new Date(this.form.controls['dashboard_publish_date'].value).setHours(23, 59, 59, 0);
      this.form.get('dashboard_publish_date').setValue(moment(new Date(date1))['_i']);
    }

    if (this.form.controls['dashboard_end_date'].value && this.form.controls['published_on_dashboard'].value === true) {
      const date2 = new Date(this.form.controls['dashboard_end_date'].value).setHours(23, 59, 59, 0);
      this.form.get('dashboard_end_date').setValue(moment(new Date(date2))['_i']);
    }

    if (this.form.controls['gallery_publish_date'].value && this.form.controls['published_on_gallery'].value === true) {
      const date3 = new Date(this.form.controls['gallery_publish_date'].value).setHours(23, 59, 59, 0);
      this.form.get('gallery_publish_date').setValue(moment(new Date(date3))['_i']);
    }

    if (this.form.controls['gallery_end_date'].value && this.form.controls['published_on_gallery'].value === true) {
      const date4 = new Date(this.form.controls['gallery_end_date'].value).setHours(23, 59, 59, 0);
      this.form.get('gallery_end_date').setValue(moment(new Date(date4))['_i']);
    }

    const attachment = await this.fileService.uploadFilesS3(this.photos, 'gallery/albums');

    if (!attachment) {
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.loading.save = false;
      return;
    }
    this.form.get('attachments').setValue(attachment);

    this.schoolGalleryService.albumAdd(this.form.value).subscribe((response: ApiModel<SchoolGalleryAlbumModel>) => {
      if (response.status) {
        this.toastr.success('Album Successfully Added!', code.success.success);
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
}
