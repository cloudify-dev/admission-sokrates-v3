import {
  ChangeDetectorRef,
  Component,
  OnInit,
  ViewChild,
  AfterViewInit,
  TemplateRef,
  ChangeDetectionStrategy,
} from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NbDialogService, NbToastrService } from '@nebular/theme';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AuthService } from '../../../../@core/api/auth.service';
import { InformationService } from '../../../../@core/api/information.service';
import { code } from '../../../../@core/data/code';
import { PagedData, PageInfo, PageParam } from '../../../../@core/data/page';
import {
  PERMISSION_ANNOUNCEMENT_ADD,
  PERMISSION_ANNOUNCEMENT_DELETE,
  PERMISSION_ANNOUNCEMENT_EDIT,
  PERMISSION_ANNOUNCEMENT_VIEW,
} from '../../../../@core/data/permissions';
import { LocalStorageService } from '../../../../@core/utils/local-storage.service';
import {FileService} from '../../../../@core/utils/file.service';
import {saveAs} from 'file-saver';

@Component({
  selector: 'skr-announcement-list',
  templateUrl: './announcement-list.component.html',
  styleUrls: ['./announcement-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AnnouncementListComponent implements OnInit, AfterViewInit {
  @ViewChild('tableAnnouncementList') table: any;

  pageParam = new PageParam({
    sorts: [],
  });

  permission = {
    view: PERMISSION_ANNOUNCEMENT_VIEW,
    add: PERMISSION_ANNOUNCEMENT_ADD,
    edit: PERMISSION_ANNOUNCEMENT_EDIT,
    delete: PERMISSION_ANNOUNCEMENT_DELETE,
  };

  loading = {
    loadData: 0,
    delete: {},
  };

  message = {
    error: null,
  };

  subscriber = {
    list: null,
    delete: null,
    auth: null,
    roles: null,
  };

  userId = null;
  user = null;
  rows = [];
  cache = {};

  paramForm: FormGroup;

  constructor(
    private ref: ChangeDetectorRef,
    private route: ActivatedRoute,
    private router: Router,
    private toastr: NbToastrService,
    private informationService: InformationService,
    private localStorageService: LocalStorageService,
    private dialogService: NbDialogService,
    private fileService: FileService,
    public authService: AuthService,
  ) { }

  ngOnInit() {
    this.initForm();
    this.getCurrentUser();
  }

  getCurrentUser(): void {

    if (this.subscriber.auth) {
      this.subscriber.auth.unsubscribe();
    }

    this.subscriber.auth =
      this
        .authService
        .check()
        .subscribe(res => {
          if (res.status) {
            const user = res.data;
            this.validateSuperAdmin(user);
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
  }

  validateSuperAdmin(data: any): void {
    const user = data;
    const roles = user.roles.split(';');
    const index = roles.findIndex(i => i === 'SUPERADMIN');
    if (index !== -1 ) {
      this.userId = null;
      return;
    }

    this.userId = user.user_id;
    this.getRolesIds();
  }

  getRolesIds(): void {
    if (this.subscriber.roles) {
      this.subscriber.roles.unsubscribe();
    }

    this.subscriber.roles =
      this
        .authService
        .userRoleGet(this.userId)
        .subscribe(res => {
          if (res.status) {
            const user = res.data;
            this.user = user.map(i => {
              return {
                role_ids: i.role_id,
                school_level_ids: i.relations.map(j => j.school_level_id).join(','),
                school_location_ids: i.relations.map(j => j.school_location_id).join(','),
              };
            });
            this.user = this.user[0];
            this.setPage(null, true);
          } else {
            this.toastr.danger(res.message, code.error.error);
          }
          this.ref.detectChanges();
        }, err => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
  }


  ngAfterViewInit(): void {
    this.setPage(null, true);
  }

  initForm(): void {
    this.paramForm = new FormGroup({
      tag_id: new FormControl(null),
      role_id: new FormControl(null),
      information_type_id: new FormControl(null),
    });
  }

  setPageSort($event): void {
    if (!$event) {
      return;
    }
    // set sorting
    this.pageParam.sorts = $event.sorts;
    // get data & reset page
    this.setPage(null, true);
  }

  setPage(pageInfo: PageInfo = null, reset: boolean = false): void {
    if (reset) {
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
    this.loading.loadData++;
    this.ref.detectChanges();

    if (this.subscriber.list) {
      this.subscriber.list.unsubscribe();
    }

    this.subscriber.list =
      this
        .getAnnouncements()
        .subscribe(pagedData => {
          if (!pagedData) {
            this.loading.loadData = 0;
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
            this.rows = new Array<any>(pagedData.page.total_elements || 0);
          }

          // calc starting index
          const start = pagedData.page.offset - pagedData.page.size;
          // add new items in correct position
          const rows = [...this.rows];
          // Insert new rows into correct position
          rows.splice(start, pagedData.page.size, ...pagedData.data);
          // Set rows to our new rows for display
          this.rows = rows;
          this.loading.loadData = 0;
          // detect changes
          this.ref.detectChanges();
        }, error => {
          this.loading.loadData = 0;
          // detect changes
          this.ref.detectChanges();
        });
  }

  getAnnouncements(): Observable<PagedData<any>> {
    return this.informationService.announcementList({
      ...PageParam.encode(this.pageParam),
      ...this.paramForm.value,
      ...this.user,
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
            this.message.error = i.message;
            this.toastr.danger(i.message, code.error.error);
          }
        }),
      );
  }

  onChangeInformationType(item): void {
    this.paramForm.controls['information_type_id'].setValue(item ? item.information_type_id : null);
    this.setPage(null, true);
  }

  onChangeTag(item): void {
    this.paramForm.controls['tag_id'].setValue(item ? item.tag_id : null);
    this.setPage(null, true);
  }

  onChangeRoles(item): void {
    this.paramForm.controls['role_id'].setValue(item ? item.role_id : null);
    this.setPage(null, true);
  }

  onClickEdit(value): void {
    this.router.navigate([`./${value}/edit`], {relativeTo: this.route});
  }

  onDelete(informationId): void {
    if (this.subscriber.delete) {
      this.subscriber.delete.unsubscribe();
    }

    this.loading.delete[informationId] = true;
    this.subscriber.delete =
      this
        .informationService
        .announcementDelete(informationId).subscribe(response => {
        if (response.status) {
          const informationIdx = this.rows.findIndex(i => i.information_id === informationId);
          if (informationIdx !== -1) {
            this.rows.splice(informationIdx, 1);
            this.toastr.success('Delete Announcement Data Success', 'Success');
            this.setPage(null, true);
          }
        } else {
          this.message.error = response.message;
          this.toastr.danger(this.message.error, code.error.error);
        }
        this.loading.delete[informationId] = false;
        this.ref.detectChanges();
      }, error => {
        this.message.error = code.error.internal_server_error;
        this.toastr.danger(this.message.error, code.error.error);
        this.loading.delete[informationId] = false;
        this.ref.detectChanges();
      });
  }

  open(dialog: TemplateRef<any>, attachment: Array<any>): void {
    this.dialogService.open(dialog, {context: attachment});
  }

  toggleExpandRow(row): void {
    this.table.rowDetail.toggleExpandRow(row);
    this.ref.detectChanges();
  }

  download(url: string, filename: string): void {
    window.open(url);
    this.fileService.downloadFile(url)
      .subscribe(response => {
        const blob: any = new Blob([response], { type: 'text/json; charset=utf-8' });
        window.URL.createObjectURL(blob);
        saveAs(blob, filename);
      }, error => {
      });
  }

}
