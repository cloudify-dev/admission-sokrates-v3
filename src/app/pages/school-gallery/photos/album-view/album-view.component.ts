import {ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {SchoolGalleryAlbumModel} from '../../../../@core/data/school-gallery-album';
import {ActivatedRoute, Router} from '@angular/router';
import {SchoolGalleryService} from '../../../../@core/api/school-gallery.service';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';
import {ApiModel} from '../../../../@core/data/api';
import * as moment from 'moment';

@Component({
  selector: 'skr-album-view',
  templateUrl: './album-view.component.html',
  styleUrls: ['./album-view.component.scss'],
})
export class AlbumViewComponent implements OnInit {

  detail: SchoolGalleryAlbumModel;

  photos = [];
  albumName = null;
  uploadedDate = null;
  min: Date;
  albumId = null;
  error = null;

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
  ) {}

  ngOnInit() {
    this.getParams();
  }

  onCancel() {
    this.router.navigate([`../../`], {relativeTo: this.route});
  }

  getParams(): void {
    this.route.params
      .subscribe(params => {
        this.albumId = params.album_id;
        this.getDetail();
      });
  }

  getDetail(): void {
    this.loading.get_detail = true;
    this.schoolGalleryService.albumDetail(this.albumId).subscribe((response: ApiModel<SchoolGalleryAlbumModel>) => {
      if (response.status) {
        // console.log(response.data);
        this.detail = response.data;
        this.photos = response.data.photos;
        this.albumName = response.data.album_name;
        this.uploadedDate  = moment(new Date(this.detail.created_at)).format('DD MMM YYYY');
        // console.log(this.uploadedDate, this.albumName);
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
}
