import {ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {SchoolGalleryNewsletterModel} from '../../../../@core/data/school-gallery-newsletter';
import {SchoolGalleryService} from '../../../../@core/api/school-gallery.service';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {FormControl} from '@angular/forms';

@Component({
  selector: 'skr-gallery-list-expired-newsletter',
  templateUrl: './gallery-list-unpublish-newsletter.component.html',
  styleUrls: ['./gallery-list-unpublish-newsletter.component.scss'],
})
export class GalleryListUnpublishNewsletterComponent implements OnInit {

  @ViewChild('tableNewsletter') tableNewsletter;

  newsletterList: Array<SchoolGalleryNewsletterModel> = [];
  pageParam = new PageParam({
    sorts: [
      {prop: 'publish_date', dir: SortDirection.asc},
    ],
  });
  sortType = SortType;
  cache = {};
  error = null;
  selectForm = new FormControl();
  publishDate = new FormControl(null);
  loading = {
    delete : false,
    table : 0,
    get_newsletter_list: 0,
  };
  subscriber = {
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

