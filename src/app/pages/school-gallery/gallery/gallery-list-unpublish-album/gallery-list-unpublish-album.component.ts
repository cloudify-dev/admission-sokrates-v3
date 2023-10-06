import {ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {SchoolGalleryAlbumModel} from '../../../../@core/data/school-gallery-album';
import {SchoolGalleryService} from '../../../../@core/api/school-gallery.service';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {FormControl} from '@angular/forms';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';

@Component({
  selector: 'skr-gallery-list-unpublish-album',
  templateUrl: './gallery-list-unpublish-album.component.html',
  styleUrls: ['./gallery-list-unpublish-album.component.scss'],
})
export class GalleryListUnpublishAlbumComponent implements OnInit {

  @ViewChild('tableAlbum') tableAlbum;

  albumList: Array<SchoolGalleryAlbumModel> = [];
  pageParam = new PageParam({
    sorts: [
      {prop: 'dashboard_publish_date', dir: SortDirection.asc},
      {prop: 'gallery_publish_date', dir: SortDirection.asc},
    ],
  });
  sortType = SortType;
  cache = {};
  error = null;
  dashboardDate = new FormControl(null);
  galleryDate = new FormControl(null);
  publishDate = new FormControl(null);
  loading = {
    delete : false,
    table : 0,
    get_album_list : 0,
    get_newsletter_list: 0,
  };
  subscriber = {
    get_albumList: null,
    get_newsletterList: null,
    delete: null,
    search: null,
  };
  filter = 'unpublished';

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private schoolGalleryService: SchoolGalleryService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) {}

  ngOnInit() {
  }

  setPageSortAlbum($event) {
    if (!$event) {
      return;
    }
    this.pageParam.sorts = $event.sorts;
    this.setPageAlbum(null, true);
  }

  setPageAlbum(pageInfo: PageInfo = null, reset: boolean = false) {
    if (reset) {
      pageInfo = this.pageParam.resetPage(this.tableAlbum.pageSize);
      this.albumList = [];
      this.cache = {};
    }
    this.pageParam.fromPageInfo(pageInfo);
    if (this.cache[this.pageParam.page_number]) {
      return;
    }
    this.cache[this.pageParam.page_number] = true;

    this.loading.get_album_list++;
    this.ref.detectChanges();

    if (this.subscriber.get_albumList) {
      this.subscriber.get_albumList.unsubscribe();
    }

    this.subscriber.get_albumList = this.getAlbumList().subscribe(
      (pagedData) => {
        if (!pagedData) {
          this.loading.get_album_list--;
          this.ref.detectChanges();
          return;
        }
        this.pageParam.total_elements = pagedData.page.total_elements;
        if (!this.albumList || this.albumList.length === 0) {
          this.albumList = new Array<SchoolGalleryAlbumModel>(pagedData.page.total_elements || 0);
        }

        const start = pagedData.page.offset - pagedData.page.size;
        const data = [...this.albumList];
        data.splice(start, pagedData.page.size, ...pagedData.data);
        this.albumList = data;
        this.loading.get_album_list--;
        this.ref.detectChanges();
      },
      (error) => {
        this.loading.get_album_list--;
      },
    );
  }

  getAlbumList(): Observable<PagedData<SchoolGalleryAlbumModel>> {
    return this.schoolGalleryService
      .AlbumList({
        ...PageParam.encode(this.pageParam),
        galleryDate: this.galleryDate.value,
        dashboardDate: this.dashboardDate.value,
        filter: this.filter,
      })
      .pipe(
        map((i) => {
          if (i.status) {
            return {
              data: i.data,
              page: {
                offset: i.meta.page.offset,
                size: i.meta.page.size,
                page_number: i.meta.page.page_number,
                total_elements: i.meta.page.total_elements,
              },
            };
          } else {
            this.error = i.message;
            this.toastr.danger(i.message, code.error.error);
          }
        }),
      );
  }

  onCancel() {
    this.router.navigate([`../`], {relativeTo: this.route});
  }
}
