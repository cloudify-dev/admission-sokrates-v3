import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {AcademicService} from '../../../../../@core/api/academic.service';
import {Observable, Subscription} from 'rxjs';
import {PathwayModel} from '../../../../../@core/data/pathway';
import {PagedData, PageInfo, PageParam} from '../../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {map} from 'rxjs/internal/operators';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../../@core/data/code';
import {FormControl} from '@angular/forms';
import {debounceTime} from 'rxjs/operators';
import {
  PERMISSION_PATHWAY_EDIT,
  PERMISSION_PATHWAY_REMOVE,
  PERMISSION_PATHWAY_VIEW,
} from '../../../../../@core/data/permissions';
import {AuthService} from '../../../../../@core/api/auth.service';

@Component({
  selector: 'skr-master-pathway',
  templateUrl: './master-pathway.component.html',
  styleUrls: ['./master-pathway.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasterPathwayComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('tablePathwayList') table: any;

  rows = [];
  loading = {
    get_pathway_list: false,
    delete: {},
  };
  cache = {};
  error: any;
  pageParam = new PageParam({
    sorts: [
      {prop: 'pathway_name', dir: SortDirection.asc},
      {prop: 'pathway_description', dir: SortDirection.asc},
    ],
  });
  sortType = SortType;

  search: FormControl = new FormControl(null);
  searchSubscription: Subscription;

  permission = {
    view: PERMISSION_PATHWAY_VIEW,
    edit: PERMISSION_PATHWAY_EDIT,
    remove: PERMISSION_PATHWAY_REMOVE,
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private academicService: AcademicService,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    public authService: AuthService,
  ) {
  }

  ngOnInit() {
  }

  ngOnDestroy() {
    if (this.searchSubscription) {
      this.searchSubscription.unsubscribe();
    }
  }

  ngAfterViewInit() {
    this.searchSubscription = this.search.valueChanges
      .pipe(debounceTime(1000))
      .subscribe(res => {
        this.setPage(null, true);
      });
  }

  onClickEdit(value: number) {
    this.router.navigate([`./${value}/edit-pathway`], {relativeTo: this.route});
  }

  onClickDelete(event: boolean, id: number) {
    if (event) {
      this.loading.delete[id] = true;
      this.academicService.schoolMasterDeletePathway(
        id,
      ).subscribe(response => {
        if (response.status) {
          const pathwayIdx = this.rows.findIndex(i => {
            return i.pathway_id === id;
          });

          if (pathwayIdx !== -1) {
            this.rows.splice(pathwayIdx, 1);
          }
          this.table.count--;
          this.ref.detectChanges();
          this.toastr.success('Berhasil hapus data', 'Success');
        } else {
          this.error = response.message;
          this.toastr.danger(this.error);
        }
        this.loading.delete = false;
      }, error => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error);
        this.loading.delete[id] = false;
      });
    }

  }

  setPageSort($event) {
    if (!$event) {
      return;
    }
    // set sorting
    this.pageParam.sorts = $event.sorts;
    // get data & reset page
    this.setPage(null, true);
  }

  setPage(pageInfo: PageInfo = null, reset: boolean = false) {

    if (reset) {
      // reset Page
      pageInfo = this.pageParam.resetPage(this.table.pageSize);
      this.rows = [];
      this.cache = {};
    }
    this.ref.detectChanges();
    // current page number is determined by last call to setPage
    this.pageParam.fromPageInfo(pageInfo);


    // don't load same data twice
    if (this.cache[this.pageParam.page_number]) {
      return;
    }
    this.cache[this.pageParam.page_number] = true;

    // counter of pages loading
    this.loading.get_pathway_list = true;
    this.ref.detectChanges();

    // console.log(this.filter.value);

    this
      .getPathwayList()
      .subscribe(pagedData => {

        if (!pagedData) {
          this.loading.get_pathway_list = false;
          this.ref.detectChanges();
          return;
        }

        // update total count
        this.pageParam.total_elements = pagedData.page.total_elements;

        // create array to store data if missing
        if (!this.rows || this.rows.length === 0) {
          // length should be total count
          this.rows = new Array<PathwayModel>(pagedData.page.total_elements || 0);
        }

        // calc starting index
        const start = pagedData.page.offset - pagedData.page.size;
        // add new items in correct position
        const rows = [...this.rows];
        // Insert new rows into correct position
        rows.splice(start, pagedData.page.size, ...pagedData.data);
        // Set rows to our new rows for display
        this.rows = rows;

        this.loading.get_pathway_list = false;

        // detect changes
        this.ref.detectChanges();
      }, error => {

        this.loading.get_pathway_list = false;
      });
  }

  getPathwayList(): Observable<PagedData<PathwayModel>> {
    return this.academicService.schoolMasterGetPathwayList({
      ...PageParam.encode(this.pageParam),
      search: this.search.value,
    })
      .pipe(
        map(i => {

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

  onSearch() {

  }
}
