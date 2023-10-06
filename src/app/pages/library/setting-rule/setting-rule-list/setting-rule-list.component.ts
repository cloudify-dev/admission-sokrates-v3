import {Component, OnInit, ChangeDetectionStrategy, ViewChild, ChangeDetectorRef} from '@angular/core';
import {LibrarySettingRuleModel} from '../../../../@core/data/library-setting-rule';
import {SortDirection, SortType} from '@swimlane/ngx-datatable';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {NbToastrService} from '@nebular/theme';
import {PagedData, PageInfo, PageParam} from '../../../../@core/data/page';
import {LibraryService} from '../../../../@core/api/library.service';
import {ActivatedRoute, Router} from '@angular/router';
import {ApiModel} from '../../../../@core/data/api';
import {code} from '../../../../@core/data/code';
import {
  PERMISSION_LIBRARY_SETTING_RULE_ADD,
  PERMISSION_LIBRARY_SETTING_RULE_DELETE,
  PERMISSION_LIBRARY_SETTING_RULE_VIEW,
} from '../../../../@core/data/permissions';

@Component({
  selector: 'skr-setting-rule-list',
  templateUrl: './setting-rule-list.component.html',
  styleUrls: ['./setting-rule-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingRuleListComponent implements OnInit {

  @ViewChild('tableSettingRuleList') tableSettingRuleList;

  settingRuleForm: FormGroup;
  rows: Array<LibrarySettingRuleModel> = [];
  sortType = SortType;
  cache = {};
  error = null;

  pageParam = new PageParam({
    sorts: [
      // {prop: 'status', dir: SortDirection.asc},
    ],
  });

  permissions = {
    add: PERMISSION_LIBRARY_SETTING_RULE_ADD,
    view: PERMISSION_LIBRARY_SETTING_RULE_VIEW,
    delete: PERMISSION_LIBRARY_SETTING_RULE_DELETE,
  };

  loading = {
    table: 0,
    export_excel: false,
    delete: {},
    getSettingRuleList: false,
  };

  subscriber = {
    get_transaction_history_list: null,
    search: null,
    export_excel: null,
    getSettingRuleList: null,
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private libraryService: LibraryService,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
  ) { }

  ngOnInit(): void {
    this.getSettingRuleList();
    this.initForm();
  }

  initForm(): void {
    this.settingRuleForm = new FormGroup({
      setting_id: new FormControl(null),
      role_id: new FormControl(null),
      role_name: new FormControl(null),
      max_day_borrowed: new FormControl(null, Validators.required),
      max_book_borrowed: new FormControl(null, Validators.required),
      fine_perday: new FormControl(null, Validators.required),
      max_fee: new FormControl(null, Validators.required),
      is_new: new FormControl(null),
    });
  }

  // setPageSort($event) {
  //   if (!$event) {
  //     return;
  //   }
  //   // set sorting
  //   this.pageParam.sorts = $event.sorts;
  //   // get data & reset page
  //   this.setPage(null, true);
  // }
  //
  // setPage(pageInfo: PageInfo = null, reset: boolean = false) {
  //   if (reset) {
  //     // reset Page
  //     pageInfo = this.pageParam.resetPage(this.tableSettingRuleList.pageSize);
  //     this.rows = [];
  //     this.cache = {};
  //   }
  //
  //   // current page number is determined by last call to setPage
  //   this.pageParam.fromPageInfo(pageInfo);
  //
  //   // don't load same data twice
  //   if (this.cache[this.pageParam.page_number]) {
  //     return;
  //   }
  //   this.cache[this.pageParam.page_number] = true;
  //
  //   // counter of pages loading
  //   this.loading.table++;
  //   this.ref.detectChanges();
  //
  //   if (this.subscriber.get_transaction_history_list) {
  //     this.subscriber.get_transaction_history_list.unsubscribe();
  //   }
  //
  //   this.subscriber.get_transaction_history_list = this.getSettingRuleList().subscribe(pagedData => {
  //     if (!pagedData) {
  //       this.loading.table--;
  //       this.ref.detectChanges();
  //       return;
  //     }
  //
  //     // update total count
  //     this.pageParam.total_elements = pagedData.page.total_elements;
  //
  //     // create array to store data if missing
  //     if (!this.rows || this.rows.length === 0) {
  //       // length should be total count
  //       this.rows = new Array<LibrarySettingRuleModel>(pagedData.page.total_elements || 0);
  //     }
  //
  //     // calc starting index
  //     const start = pagedData.page.offset - pagedData.page.size;
  //
  //     // add new items in correct position
  //     const rows = [...this.rows];
  //     // Insert new rows into correct position
  //     rows.splice(start, pagedData.page.size, ...pagedData.data);
  //     // Set rows to our new rows for display
  //     this.rows = rows;
  //
  //     this.loading.table--;
  //
  //     // detect changes
  //     this.ref.detectChanges();
  //
  //     }, error => {
  //     this.loading.table--;
  //   });
  // }

  getSettingRuleList(): void {
    this.loading.getSettingRuleList = true;
    if (this.subscriber.getSettingRuleList) {
      this.subscriber.getSettingRuleList.unsubscribe();
    }

    this.subscriber.getSettingRuleList = this.libraryService.settingRuleList().subscribe(res => {
      if (res.status) {
        this.rows = res.data;
      } else {
        this.toastr.danger(res.message, code.error.error);
      }
      this.loading.getSettingRuleList = false;
      this.ref.detectChanges();
    }, err => {
      this.loading.getSettingRuleList = false;
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.ref.detectChanges();
    });
  }

  onClickAddOrEdit(): void {
    this.router.navigate(['./add-or-edit'], {relativeTo: this.route});
  }

  onClickDelete(settingId): void {
    this.loading.delete[settingId] = true;
    this.libraryService.settingRuleDelete(settingId).subscribe((response: ApiModel<LibrarySettingRuleModel>) => {
      if (response.status) {
        const index = this.rows.findIndex((settingRule: LibrarySettingRuleModel) => settingRule.setting_id === settingId);
        if (index !== -1) {
          this.rows.splice(index, 1);
          this.toastr.success('[Setting Rule] Deleted!', code.success.success);
        }
      } else {
        this.toastr.danger(response.message, code.error.error);
      }
      this.loading.delete[settingId] = false;
      this.ref.detectChanges();
    }, (error) => {
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.loading.delete[settingId] = false;
      this.ref.detectChanges();
    });
  }
}
