import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {NbDialogService, NbToastrService} from '@nebular/theme';
import {ExtracurricularService} from '../../../../@core/api/extracurricular.service';
import {code} from '../../../../@core/data/code';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {MasterCategoryModel} from '../../../../@core/data/master-category';
import {Observable} from 'rxjs';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {map} from 'rxjs/internal/operators';
import Swal from 'sweetalert2';
import {
  PERMISSION_MASTER_CATEGORY_ADD,
  PERMISSION_MASTER_CATEGORY_DELETE,
  PERMISSION_MASTER_CATEGORY_EDIT,
  PERMISSION_MASTER_CATEGORY_VIEW,
} from '../../../../@core/data/permissions';
import {AuthService} from '../../../../@core/api/auth.service';

@Component({
  selector: 'skr-master-category-list',
  templateUrl: './master-category-list.component.html',
  styleUrls: ['./master-category-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasterCategoryListComponent implements OnInit {

  @ViewChild('taleMasterCategoryList') table: any;

  pageParam = new PageParam({
    sorts: [
      {prop: 'category_name', dir: SortDirection.asc},
      {prop: 'category_description', dir: SortDirection.asc},
    ],
  });

  sortType = SortType;
  cache = {};
  rows: MasterCategoryModel[];

  permission = {
    add: PERMISSION_MASTER_CATEGORY_ADD,
    edit: PERMISSION_MASTER_CATEGORY_EDIT,
    delete: PERMISSION_MASTER_CATEGORY_DELETE,
    view: PERMISSION_MASTER_CATEGORY_VIEW,
  };

  loading = {
    init: true,
    table: 0,
    active: {},
    delete: {},
  };

  subscriber = {
    get_excul: null,
    delete: null,
    exists: null,
  };

  error = null;
  length = 0;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private dialogService: NbDialogService,
    private toastrService: NbToastrService,
    private extracurricularService: ExtracurricularService,
    private ref: ChangeDetectorRef,
    public authService: AuthService,
  ) {
  }

  ngOnInit(): void {
  }

  getMasterCategoryList(): Observable<PagedData<MasterCategoryModel>> {
    return this.extracurricularService.masterCategoryList({
      ...PageParam.encode(this.pageParam),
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
            this.toastrService.danger(i.message, code.error.error);
          }
        }),
      );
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

  /**
   *
   * @param pageInfo -> property/variable dari ngx-datatable (frontend)
   * @param reset
   */
  setPage(pageInfo: PageInfo = null, reset: boolean = false) {
    if (reset) {
      // reset Page
      pageInfo = this.pageParam.resetPage(this.table.pageSize);
      this.rows = [];
      this.cache = {};
    }
    // current page number is determined by last call to setPage
    this.pageParam.fromPageInfo(pageInfo);
    // don't load same data twice
    if (this.cache[this.pageParam.page_number]) {
      return;
    }
    this.cache[this.pageParam.page_number] = true;

    // counter of pages loading
    this.loading.table++;
    this.ref.detectChanges();

    if (this.subscriber.get_excul) {
      this.subscriber.get_excul.unsubscribe();
    }

    this.subscriber.get_excul = this
      .getMasterCategoryList()
      .subscribe(pagedData => {

        if (!pagedData) {
          this.loading.table--;
          this.ref.detectChanges();
          return;
        }

        /**
         * pagedData -> backend
         */
        // update total count
        this.pageParam.total_elements = pagedData.page.total_elements;
        // create array to store data if missing
        if (!this.rows || this.rows.length === 0) {
          // length should be total count
          this.rows = new Array<MasterCategoryModel>(pagedData.page.total_elements || 0);
        }

        // calc starting index
        const start = pagedData.page.offset - pagedData.page.size;
        // add new items in correct position
        const rows = [...this.rows];
        // Insert new rows into correct position
        rows.splice(start, pagedData.page.size, ...pagedData.data);
        // Set rows to our new rows for display
        this.rows = rows;

        this.loading.table = 0;

        // detect changes
        this.ref.detectChanges();
      }, error => {
        this.loading.table = 0;
        this.ref.detectChanges();
      });
  }

  onClickEdit(value) {
    this.router.navigate([`./${value}/edit`], {relativeTo: this.route});
  }

  onClickChange($event, id: number, data: MasterCategoryModel) {
    this.rows.findIndex(row => {
      if (row?.category_id === id) {
        if (row.is_active === true) {
          row.is_active = false;
        } else {
          row.is_active = true;
        }
      }
    });

    if ($event) {
      this.extracurricularService.masterCategoryUpdate(id, data)
        .subscribe(response => {
          if (response.status) {
            this.toastrService.success(`[${data.category_name}] Changed`, 'Success');
          } else {
            this.error = response.message;
            this.toastrService.danger(response.message);
          }
          this.ref.detectChanges();
        }, error => {
          this.error = code.error.internal_server_error;
          this.toastrService.danger(code.error.internal_server_error);
          this.ref.detectChanges();
        });
    }
  }

  onDelete(id: number): void {
    Swal.fire({
      title: 'Are you sure want to delete this data?',
      text: 'You wont be able to revert this!',
      icon: 'warning',
      showCancelButton: true,
      showCloseButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'OK',
    }).then(res => {
      if (res.isConfirmed) {
        this.loading.delete[id] = true;

        if (this.subscriber.delete) {
          this.subscriber.delete.unsubscribe();
        }

        this.subscriber.delete = this.extracurricularService.masterCategoryDelete(id)
          .subscribe(response => {
            if (response.status) {
              const categoryIdx = this.rows.findIndex(i => {
                return i.category_id === id;
              });
              if (categoryIdx !== -1) {
                this.rows.splice(categoryIdx, 1);
              }
              this.toastrService.success(code.success.data_deleted, code.success.success);
            } else {
              this.error = response.message;
              this.toastrService.danger(response.message);
            }
            this.loading.delete[id] = false;
            this.ref.detectChanges();
          }, error => {
            this.loading.delete[id] = false;
            this.error = code.error.internal_server_error;
            this.toastrService.danger(code.error.internal_server_error);
            this.ref.detectChanges();
          });
      }
    });
  }

  onClickDelete(id): void {
    if (this.subscriber.exists) {
      this.subscriber.exists.unsubscribe();
    }

    this.subscriber.exists =
    this
      .extracurricularService
      .masterCategoryExists(id)
      .subscribe(res => {
        if (res.status) {
          const data = res.data;
          if (data) {
            Swal.fire({
              title: 'Warning!',
              text: 'This item cannot be removed, because it is used in the existing extracurriculars!',
              icon: 'warning',
              confirmButtonColor: '#3085d6',
              confirmButtonText: 'OK',
            }).then(response => {
              if (response.isConfirmed) {
                return;
              }
            });
          } else {
            this.onDelete(id);
          }
        } else {
          this.toastrService.danger(res.message, code.error.error);
        }
        this.ref.detectChanges();
      }, err => {
        this.toastrService.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      });
  }

}
