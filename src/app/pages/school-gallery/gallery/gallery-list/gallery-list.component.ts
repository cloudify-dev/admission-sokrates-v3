import {ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {FormControl} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {SchoolGalleryService} from '../../../../@core/api/school-gallery.service';
import {SchoolGalleryAlbumModel} from '../../../../@core/data/school-gallery-album';
import {ApiModel} from '../../../../@core/data/api';
import {code} from '../../../../@core/data/code';
import {NbToastrService} from '@nebular/theme';
import {SchoolGalleryNewsletterModel} from '../../../../@core/data/school-gallery-newsletter';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {Observable, Subscription} from 'rxjs';
import {debounceTime, map} from 'rxjs/operators';
import 'rxjs-compat/add/operator/debounceTime';

@Component({
  selector: 'skr-gallery-list',
  templateUrl: './gallery-list.component.html',
  styleUrls: ['./gallery-list.component.scss'],
})
export class GalleryListComponent implements OnInit {

  @ViewChild('tableAlbum') tableAlbum;
  @ViewChild('tableNewsletter') tableNewsletter;
  albumList: Array<SchoolGalleryAlbumModel> = [];
  newsletterList: Array<SchoolGalleryNewsletterModel> = [];

  data = [
    {
      option_id: 1,
      option_name: 'Photos',
    },
    {
      option_id: 2,
      option_name: 'Newsletters',
    },
  ];

  pageParam = new PageParam({
    sorts: [
      {prop: 'gppod.publish_date', dir: SortDirection.asc},
      {prop: 'gppog.publish_date', dir: SortDirection.asc},
      {prop: 'publish_date', dir: SortDirection.asc},
      {prop: 'status', dir: SortDirection.asc},
    ],
  });

  sortType = SortType;
  cache = {};
  error = null;
  showPhoto: boolean = false;
  showNewsletter: boolean = false;
  selectForm = new FormControl();
  dashboardDate = new FormControl(null);
  galleryDate = new FormControl(null);
  publishDate = new FormControl(null);
  searchAlbum = new FormControl(null);
  searchAlbumSubscription: Subscription;
  searchNewsletter = new FormControl(null);
  searchNewsletterSubscription: Subscription;

  loading = {
    delete : {},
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

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private schoolGalleryService: SchoolGalleryService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.searchAlbumSubscription = this.searchAlbum.valueChanges.debounceTime(1000).subscribe(() => {
      this.setPageAlbum(null, true);
    });
    this.searchNewsletterSubscription = this.searchNewsletter.valueChanges.debounceTime(1000).subscribe(() => {
      this.setPageNewsletter(null, true);
    });
  }

  showForm() {
    if (this.selectForm.value === 1) {
      this.showPhoto = true;
      this.showNewsletter = false;
      this.loading.get_album_list = 0;
      this.loading.get_newsletter_list = 0;
      this.albumList = [];
      this.cache = {};
    } else if (this.selectForm.value === 2) {
      this.showPhoto = false;
      this.showNewsletter = true;
      this.loading.get_album_list = 0;
      this.loading.get_newsletter_list = 0;
      this.newsletterList = [];
      this.cache = {};
    }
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
        search: this.searchAlbum.value,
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

  setPageSortNewsletter($event) {
    if (!$event) {
      return;
    }
    this.pageParam.sorts = $event.sorts;
    this.setPageNewsletter(null, true);
  }

  setPageNewsletter(pageInfo: PageInfo = null, reset: boolean = false) {
    if (reset) {
      pageInfo = this.pageParam.resetPage(this.tableNewsletter.pageSize);
      this.newsletterList = [];
      this.cache = {};
    }
    this.pageParam.fromPageInfo(pageInfo);
    if (this.cache[this.pageParam.page_number]) {
      return;
    }
    this.cache[this.pageParam.page_number] = true;

    this.loading.get_newsletter_list++;
    this.ref.detectChanges();

    if (this.subscriber.get_newsletterList) {
      this.subscriber.get_newsletterList.unsubscribe();
    }

    this.subscriber.get_newsletterList = this.getNewsletterList().subscribe(
      (pagedData) => {
        if (!pagedData) {
          this.loading.get_newsletter_list--;
          this.ref.detectChanges();
          return;
        }
        this.pageParam.total_elements = pagedData.page.total_elements;
        if (!this.newsletterList || this.newsletterList.length === 0) {
          this.newsletterList = new Array<SchoolGalleryNewsletterModel>(pagedData.page.total_elements || 0);
        }

        const start = pagedData.page.offset - pagedData.page.size;
        const data = [...this.newsletterList];
        data.splice(start, pagedData.page.size, ...pagedData.data);
        this.newsletterList = data;
        this.loading.get_newsletter_list--;
        this.ref.detectChanges();
      },
      (error) => {
        this.loading.get_newsletter_list--;
      },
    );
  }

  getNewsletterList(): Observable<PagedData<SchoolGalleryNewsletterModel>> {
    return this.schoolGalleryService
      .NewsletterList({
        ...PageParam.encode(this.pageParam),
        publishDate: this.publishDate.value,
        search: this.searchNewsletter.value,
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

  onCLickAddAlbum() {
    this.router.navigate([`./add-album`], {relativeTo: this.route});
  }

  onCLickAddNewsletter() {
    this.router.navigate([`./add-newsletter`], {relativeTo: this.route});
  }

  onCLickExpiredAlbum() {
    this.router.navigate([`./expired-album`], {relativeTo: this.route});
  }

  onCLickUnpublishAlbum() {
    this.router.navigate([`./unpublish-album`], {relativeTo: this.route});
  }

  onCLickUnpublishNewsletter() {
    this.router.navigate([`./unpublish-newsletter`], {relativeTo: this.route});
  }

  onCLickExpiredNewsletter() {
    this.router.navigate([`./expired-newsletter`], {relativeTo: this.route});
  }

  onClickEditNewsletter(newsletter_id): void {
    this.router.navigate([`edit-newsletter/${newsletter_id}`], {relativeTo: this.route});
  }

  onClickEditAlbum(album_id): void {
    this.router.navigate([`edit-album/${album_id}`], {relativeTo: this.route});
  }


  onClickDeleteNewsletter(gallery_newsletter_id): void {
    this.loading.delete[gallery_newsletter_id] = true;
    this.schoolGalleryService.newsletterDelete(gallery_newsletter_id)
      .subscribe((response: ApiModel<SchoolGalleryNewsletterModel>) => {
        if (response.status) {
          const index = this.newsletterList.findIndex((newsletter) => newsletter.gallery_newsletter_id === gallery_newsletter_id);
          if (index !== -1) {
            this.newsletterList.splice(index, 1);
            this.toastr.success('Delete Successful', code.success.success);
            this.ref.detectChanges();
          }
        } else {
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading.delete[gallery_newsletter_id] = false;
        this.ref.detectChanges();
      }, (error) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.delete[gallery_newsletter_id] = false;
        this.ref.detectChanges();
      });
  }

  onClickDeleteAlbum(gallery_album_id): void {
    this.loading.delete[gallery_album_id] = true;
    this.schoolGalleryService.albumDelete(gallery_album_id)
      .subscribe((response: ApiModel<SchoolGalleryAlbumModel>) => {
        if (response.status) {
          const index = this.albumList.findIndex((album) => album.gallery_album_id === gallery_album_id);
          if (index !== -1) {
            this.albumList.splice(index, 1);
            this.toastr.success('Delete Successful', code.success.success);
            this.ref.detectChanges();

          }
        } else {
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading.delete[gallery_album_id] = false;
        this.ref.detectChanges();
      }, (error) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.delete[gallery_album_id] = false;
        this.ref.detectChanges();
      });
  }
}
