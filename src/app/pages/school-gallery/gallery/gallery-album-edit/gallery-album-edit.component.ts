import {ChangeDetectorRef, Component, OnInit, SecurityContext, ViewChild} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {SchoolGalleryService} from '../../../../@core/api/school-gallery.service';
import {SchoolGalleryAlbumModel} from '../../../../@core/data/school-gallery-album';
import {ApiModel} from '../../../../@core/data/api';
import {code} from '../../../../@core/data/code';
import {NbDateService, NbToastrService} from '@nebular/theme';
import * as moment from 'moment';
import {DropzoneComponent} from 'ngx-dropzone-wrapper';
import {FileService} from '../../../../@core/utils/file.service';

@Component({
  selector: 'skr-gallery-album-edit',
  templateUrl: './gallery-album-edit.component.html',
  styleUrls: ['./gallery-album-edit.component.scss'],
})
export class GalleryAlbumEditComponent implements OnInit {

  @ViewChild('dropzone', {static: true}) public dropzoneComponent: DropzoneComponent;

  detail: SchoolGalleryAlbumModel;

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

  form: FormGroup;
  showDashboard: boolean = false;
  showGallery: boolean = false;
  photos: File[] = [];
  newPhotos = [];
  photosId = [];
  images = [];
  deletedPhotos = [];
  min: Date;
  publishDateDashboard = null;
  endDateDashboard = null;
  publishDateGallery = null;
  endDateGallery = null;

  albumId = null;
  error = null;

  dashboardFirst = true;
  galleryFirst = true;

  loading = {
    save: false,
    upload: false,
    get_detail: false,
  };

  constructor(
    private toastr: NbToastrService,
    private router: Router,
    private route: ActivatedRoute,
    private ref: ChangeDetectorRef,
    private schoolGalleryService: SchoolGalleryService,
    private dateService: NbDateService<Date>,
    private fileService: FileService,
  ) {
    this.min = this.dateService.addMonth(this.dateService.today(), 0);
  }

  ngOnInit() {
    this.initForm();
    this.getParams();
  }

  getParams(): void {
    this.route.params
      .subscribe(params => {
        this.albumId = params.album_id;
        this.getFormat();
      });
  }

  getFormat(): void {
    this.loading.get_detail = true;
    this.schoolGalleryService.albumDetail(this.albumId).subscribe((response: ApiModel<SchoolGalleryAlbumModel>) => {
      if (response.status) {
        this.detail = response.data;
        this.form.patchValue({
          school_level_id: this.detail.school_level_id,
          school_location_id: this.detail.school_location_id,
          year_level_id: +this.detail.year_level_id,
          album_name: this.detail.album_name,
          album_description: this.detail.album_description,
          published_on_dashboard: this.detail.published_on_dashboard,
          dashboard_publish_date: this.detail.dashboard_publish_date,
          dashboard_end_date: this.detail.dashboard_end_date,
          published_on_gallery: this.detail.published_on_gallery,
          gallery_publish_date: this.detail.gallery_publish_date,
          gallery_end_date: this.detail.gallery_end_date,
          photos: this.detail.gallery_album,
        });
        this.publishDateDashboard = this.detail.dashboard_publish_date ? moment(new Date(this.detail.dashboard_publish_date)).format('MMM DD, YYYY') : null ;
        this.endDateDashboard = this.detail.dashboard_end_date ? moment(new Date(this.detail.dashboard_end_date)).format('MMM DD, YYYY') : null;
        this.publishDateGallery = this.detail.gallery_publish_date ? moment(new Date(this.detail.gallery_publish_date)).format('MMM DD, YYYY') : null;
        this.endDateGallery = this.detail.gallery_end_date ? moment(new Date(this.detail.gallery_end_date)).format('MMM DD, YYYY') : null;
        this.showDashboard = this.detail.published_on_dashboard === true ? false : true;
        this.showGallery = this.detail.published_on_gallery === true ? false : true;
        this.showDashboardToggle();
        this.showGalleryToggle();
        this.files();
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

  files() {
    for (let i = 0; i < this.detail.photos.length; i++) {
      this.createFile(this.detail.photos[i]);
    }
  }

  async createFile(photo) {
    const response = await fetch(photo.gallery_photo_pathfile);
    const data = await response.blob();
    const metadata = {
      type: 'image/jpeg',
    };
    const file = new File([data], photo.gallery_photo_id, metadata);
    this.photos.push(file);
  }

  initForm(): void {
    this.form = new FormGroup({
      school_level_id: new FormControl(null, Validators.required),
      school_location_id: new FormControl(null, Validators.required),
      year_level_id: new FormControl(null, Validators.required),
      album_name: new FormControl(null, Validators.required),
      album_description: new FormControl(null, Validators.required),
      published_on_dashboard: new FormControl(false),
      dashboard_publish_date: new FormControl(null),
      dashboard_end_date: new FormControl(null),
      published_on_gallery: new FormControl(false),
      gallery_publish_date: new FormControl(null),
      gallery_end_date: new FormControl(null),
      photos: new FormControl(null),
      deleted_photos: new FormControl(null),
      attachments: new FormControl(null),
    });
  }

  onCancel() {
    this.router.navigate([`../../`], {relativeTo: this.route});
  }

  async onSave() {
    this.loading.save = true;
    this.form.controls['deleted_photos'].setValue(this.deletedPhotos);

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

    const attachment = await this.fileService.uploadFilesS3(this.newPhotos, 'gallery/albums');
    if (!attachment) {
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.loading.save = false;
      return;
    }

    this.form.get('attachments').setValue(attachment);

    this.schoolGalleryService.albumUpdate(this.albumId, this.form.value).subscribe(async (response: ApiModel<SchoolGalleryAlbumModel>) => {
      if (response.status) {
        if (this.form.controls['photos'] !== null) {
          this.toastr.success('Album Successfully Edited!', code.success.success);
          this.onCancel();
        } else {
          this.toastr.success('Album Successfully Edited!', code.success.success);
          this.onCancel();
        }
      } else {
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading.save = false;
      }, (error) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.save = false;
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

  showDashboardToggle() {
    if (this.dashboardFirst === true) {
      if (this.detail.published_on_dashboard === false) {
        this.showDashboard = false;
        this.dashboardFirst = false;
      } else if (this.detail.published_on_dashboard === true) {
        this.showDashboard = true;
        this.dashboardFirst = false;
      }
    } else {
      if (this.showDashboard === false) {
        this.showDashboard = true;
      } else if (this.showDashboard === true) {
        this.showDashboard = false;
        this.form.controls['dashboard_end_date'].setValue(null);
        this.form.controls['dashboard_publish_date'].setValue(null);
        this.publishDateDashboard = null;
        this.endDateDashboard = null;
      }
    }
  }

  showGalleryToggle() {
    if (this.galleryFirst === true) {
      if (this.detail.published_on_gallery === false) {
        this.showGallery = false;
        this.galleryFirst = false;
      } else if (this.detail.published_on_gallery === true) {
        this.showGallery = true;
        this.galleryFirst = false;
      }
    } else {
      if (this.showGallery === false) {
        this.showGallery = true;
      } else if (this.showGallery === true) {
        this.showGallery = false;
        this.form.controls['gallery_end_date'].setValue(null);
        this.form.controls['gallery_publish_date'].setValue(null);
        this.publishDateGallery = null;
        this.endDateGallery = null;
      }
    }
  }

  onSelect(event) {
    for (let i = 0; i < event.addedFiles.length; i++) {
      const name = event.addedFiles[i].name;
      const params = {gallery_photo_pathfile: {name: name, type: event.addedFiles[0].type}};
      this.images.push(params);
      this.form.controls['photos'].setValue(this.images);
    }
    this.photos.push(...event.addedFiles);
    this.newPhotos.push(...event.addedFiles);
    setTimeout(() => {
      this.ref.detectChanges();
    }, 150);
  }

  findMappingId(name: string) {
    for (const i of this.detail.photos) {
      if (i.gallery_photo_id === +name) {
        return i;
      }
    }
  }

  onRemove(event) {
    this.deletedPhotos.push(this.findMappingId(event.name));
    this.photos.splice(this.photos.indexOf(event), 1);
  }
}
