import {ChangeDetectorRef, Component, OnInit, TemplateRef, ViewChild} from '@angular/core';
import {SchoolGalleryNewsletterModel} from '../../../../@core/data/school-gallery-newsletter';
import {ActivatedRoute, Router} from '@angular/router';
import {SchoolGalleryService} from '../../../../@core/api/school-gallery.service';
import {NbDialogRef, NbDialogService, NbToastrService} from '@nebular/theme';
import {ApiModel} from '../../../../@core/data/api';
import {code} from '../../../../@core/data/code';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {FormControl} from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';


@Component({
    selector: 'skr-newsletter-list',
    templateUrl: './newsletter-list.component.html',
    styleUrls: ['./newsletter-list.component.scss'],
  })
  export class NewsletterListComponent implements OnInit {

  @ViewChild('viewNewsletter') viewNewsletter;
  @ViewChild('tableNewsletter') tableNewsletter;

  newsletterList: Array<SchoolGalleryNewsletterModel> = [];
  detail: SchoolGalleryNewsletterModel = null;

  pageParam = new PageParam({
    sorts: [
      {prop: 'publish_date', dir: SortDirection.asc},
    ],
  });

  sortType = SortType;
  cache = {};
  publishDate = new FormControl(null);
  loading = {
    delete : false,
    table : 0,
    get_newsletter_list: 0,
    get_newsletter: false,
  };

  subscriber = {
    get_albumList: null,
    get_newsletterList: null,
    delete: null,
    search: null,
  };
  error = null;
  filter = 'published';
  safeURL = null;
  URL = null;
  dialogRef = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private schoolGalleryService: SchoolGalleryService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private dialogService: NbDialogService,
    private sanitizer: DomSanitizer,
  ) {}

  ngOnInit() {
  }

  onOpenView(dialog: TemplateRef<any>, gallery_newsletters_id): void {
    this.getNewsletterView(gallery_newsletters_id);
    this.URL = this.detail.newsletters_pathfile;
    this.safeURL = this.sanitizer.bypassSecurityTrustResourceUrl(this.URL);
    this.dialogRef = this.dialogService.open(dialog, {
      hasScroll: false,
      autoFocus: true,
      closeOnBackdropClick: false,
    });
  }

  closeView() {
    this.dialogRef.close();
  }

  getNewsletterView(newsletterId) {
    this.loading.get_newsletter = true;
    this.schoolGalleryService
      .newsletterDetail(newsletterId)
      .subscribe((response: ApiModel<SchoolGalleryNewsletterModel>) => {
        if (response.status) {
          this.detail = response.data;
        } else {
          this.error = response.message;
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading.get_newsletter = false;
        this.ref.detectChanges();
      }, (error) => {
        this.error = code.error.internal_server_error;
        this.loading.get_newsletter = false;
        this.toastr.danger(this.error, code.error.error);
        this.ref.detectChanges();
      });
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
