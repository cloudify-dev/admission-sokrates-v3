import {
  ChangeDetectorRef,
  Component,
  OnInit,
  ViewChild,
  TemplateRef,
  ChangeDetectionStrategy,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NbDialogService, NbToastrService } from '@nebular/theme';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { InformationService } from '../../../@core/api/information.service';
import { code } from '../../../@core/data/code';
import { PagedData, PageInfo, PageParam } from '../../../@core/data/page';
import { PERMISSION_IMPORTANT_INFORMATION_VIEW } from '../../../@core/data/permissions';
import { AuthService } from '../../../@core/api/auth.service';
import {saveAs} from 'file-saver';
import {FileService} from '../../../@core/utils/file.service';

@Component({
  selector: 'skr-important-information',
  templateUrl: './important-information.component.html',
  styleUrls: ['./important-information.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ImportantInformationComponent implements OnInit {
  @ViewChild('tableAnnouncementList') table: any;

  pageParam = new PageParam({
    sorts: [],
  });

  permission = {
    view: PERMISSION_IMPORTANT_INFORMATION_VIEW,
  };

  loading = {
    loadData: false,
  };

  message = {
    error: null,
  };

  subscriber = {
    list: null,
    auth: null,
    roles: null,
  };

  user = null;
  userId = null;
  rows = [];
  cache = {};

  constructor(
    private ref: ChangeDetectorRef,
    private route: ActivatedRoute,
    private router: Router,
    private toastr: NbToastrService,
    private informationService: InformationService,
    private dialogService: NbDialogService,
    private fileService: FileService,
    public authService: AuthService,
  ) { }

  ngOnInit() {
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
                school_level_ids: i.relations.map(j => j.school_level_id),
                school_location_ids: i.relations.map(j => j.school_location_id),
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


  setPageSort($event): void {
    if (!$event) {
      return;
    }
    // set sorting
    this.pageParam.sorts = $event.sorts;
    // get data & reset page
    this.setPage(null, true);
  }

  setPage(pageInfo: PageInfo = null, reset: boolean = false, virtualization = true): void {
    if (reset) {
      pageInfo = this.pageParam.resetPage(this.table.pageSize);

      this.rows = [];
      this.cache = {};
    }

    // current page number is determined by last call to setPage
    this.pageParam.fromPageInfo(pageInfo, virtualization);

    // counter of pages loading
    this.loading.loadData = true;
    this.ref.detectChanges();

    if (this.subscriber.list) {
      this.subscriber.list.unsubscribe();
    }
    this.subscriber.list = this
      .getInformations()
      .subscribe(pagedData => {


        if (!pagedData) {
          this.loading.loadData = false;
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
        this.loading.loadData = false;

        // detect changes
        this.ref.detectChanges();

      }, error => {

        this.loading.loadData = false;

      });
  }

  getInformations(): Observable<PagedData<any>> {
    return this.informationService.importantInformationList({
      ...PageParam.encode(this.pageParam),
      ...this.user,
    })
      .pipe(
        map(i => {
          if (i.status) {
            return {
              data: i.data.map(category => {
                return {
                  ...category,
                };
              }),
              page: {
                offset: i.meta.page.offset,
                size: i.meta.page.size,
                pag_number: i.meta.page.page_number,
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

  open(dialog: TemplateRef<any>, attachment: Array<any>): void {
    this.dialogService.open(dialog, {context: attachment});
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
