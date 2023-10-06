import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnDestroy,
  OnInit,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {ExtracurricularRuleModel} from '../../../../@core/data/extracurricular-rule';
import {FormControl} from '@angular/forms';
import {Observable, Subscription} from 'rxjs';
import {map} from 'rxjs/operators';
import {ExtracurricularService} from '../../../../@core/api/extracurricular.service';
import {NbDialogRef, NbDialogService, NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';
import {AuthService} from '../../../../@core/api/auth.service';
import {
  PERMISSION_EXTRACURRICULAR_RULE_VIEW,
  PERMISSION_EXTRACURRICULAR_RULE_EDIT,
  PERMISSION_EXTRACURRICULAR_RULE_ADD,
  PERMISSION_EXTRACURRICULAR_RULE_CHANGE_STATUS,
  PERMISSION_EXTRACURRICULAR_RULE_DELETE,
} from '../../../../@core/data/permissions';
import {LocalStorageService} from '../../../../@core/utils/local-storage.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'skr-extracurricular-rule-list',
  templateUrl: './extracurricular-rule-list.component.html',
  styleUrls: ['./extracurricular-rule-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExtracurricularRuleListComponent implements OnInit, OnDestroy {
  @ViewChild('taleExtracurricularRuleList') table: any;

  ruleId = null;

  pageParam = new PageParam({
    sorts: [
      {prop: 'rule_description', dir: SortDirection.asc},
    ],
  });

  error = null;
  modal: NbDialogRef<any>;
  viewData: ExtracurricularRuleModel;

  loading = {
    init: true,
    table: 0,
    location: true,
    view: false,
    active: {},
    delete: {},
  };

  subscriber = {
    get_list: null,
    delete: null,
    update: null,
    exists: null,
  };

  permissions = {
    view: PERMISSION_EXTRACURRICULAR_RULE_VIEW,
    add: PERMISSION_EXTRACURRICULAR_RULE_ADD,
    change_status: PERMISSION_EXTRACURRICULAR_RULE_CHANGE_STATUS,
    delete: PERMISSION_EXTRACURRICULAR_RULE_DELETE,
    edit: PERMISSION_EXTRACURRICULAR_RULE_EDIT,
  };

  sortType = SortType;
  cache = {};
  rows: ExtracurricularRuleModel[];

  filter: FormControl = new FormControl(null);
  filterSubscription: Subscription;
  schoolLocationId = null;
  schoolLevelId = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private exculRuleService: ExtracurricularService,
    private dialogService: NbDialogService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private localStorageService: LocalStorageService,
    public authService: AuthService,
  ) {
  }

  ngOnInit(): void {
    this.localStorageService.removeItem('client.select_school_level_and_location_filtered');
  }

  ngOnDestroy() {
    if (this.filterSubscription) this.filterSubscription.unsubscribe();
  }

  onChangeSchoolLocation(item) {
    if (item) {
      this.schoolLocationId = item.school_location_id;
      this.schoolLevelId = item.school_level_id;
    } else {
      this.schoolLocationId = null;
      this.schoolLevelId = null;
    }
    this.setPage(null, true);
  }

  getRules(): Observable<PagedData<ExtracurricularRuleModel>> {
    return this.exculRuleService.extracurricularRuleList({
      ...PageParam.encode(this.pageParam),
      filter: this.filter.value,
      school_location_id: this.schoolLocationId,
      school_level_id: this.schoolLevelId,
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

    if (this.subscriber.get_list) {
      this.subscriber.get_list.unsubscribe();
    }

    this.subscriber.get_list = this
      .getRules()
      .subscribe(pagedData => {

        if (!pagedData) {
          this.loading.table = 0;
          this.ref.detectChanges();
          return;
        }

        /**
         * pageData -> backend
         */
        // update total count
        this.pageParam.total_elements = pagedData.page.total_elements;

        // create array to store data if missing
        if (!this.rows || this.rows.length === 0) {
          // length should be total count
          this.rows = new Array<ExtracurricularRuleModel>(pagedData.page.total_elements || 0);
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

  onClickView(value: number, dialog: TemplateRef<any>) {
    const index = this.rows.findIndex(i => i.rule_id === value);
    // console.log(value, this.rows[index]);
    this.ruleId = value;
    this.modal = this.dialogService.open(dialog);
  }

  onClickEdit(value) {
    this.router.navigate([`./${value}/edit`], {relativeTo: this.route});
  }

  onClickChange(id: number, data: ExtracurricularRuleModel, index: number) {
    this.rows.findIndex(row => {
      if (+row.rule_id === +id) row.status = row.status !== true;
    });

    this.loading.active[index] = true;

    if (this.subscriber.update) {
      this.subscriber.update.unsubscribe();
    }

    this.subscriber.update = this.exculRuleService.extracurricularRuleUpdate(id, data)
      .subscribe(response => {
        if (response.status) {
          this.toastr.success(`[${data.rule_description}] Changed!`, code.success.success);
        } else {
          this.error = response.message;
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading.active[index] = false;
        this.ref.detectChanges();
      }, error => {
        this.loading.active[index] = false;
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      });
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

        if (this.subscriber.delete) {
          this.subscriber.delete.unsubscribe();
        }

        this.loading.delete[id] = true;
        this.subscriber.delete = this.exculRuleService.extracurricularRuleDelete(id)
          .subscribe(response => {
            if (response.status) {
              const ruleIdx = this.rows.findIndex(i => {
                return +i.rule_id === +id;
              });
              if (ruleIdx !== -1) {
                this.rows.splice(ruleIdx, 1);
              }
              this.toastr.success(code.success.data_deleted, code.success.success);
            } else {
              this.error = response.message;
              this.toastr.danger(response.message);
            }
            this.loading.delete[id] = false;
            this.ref.detectChanges();
          }, error => {
            this.loading.delete[id] = false;
            this.error = code.error.internal_server_error;
            this.toastr.danger(code.error.internal_server_error);
            this.ref.detectChanges();
          });
      }
    });
  }

  onClickDelete($event, id) {
    if (this.subscriber.exists) {
      this.subscriber.exists.unsubscribe();
    }

    this.subscriber.exists =
      this
        .exculRuleService
        .extracurricularRuleExists(id)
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
            this.toastr.danger(res.message, code.error.error);
          }
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
  }
}
