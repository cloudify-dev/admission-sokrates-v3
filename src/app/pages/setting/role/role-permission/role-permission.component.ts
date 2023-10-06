import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {AuthService} from '../../../../@core/api/auth.service';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';
import {RoleModel} from '../../../../@core/data/roles';
import {SortType} from '@swimlane/ngx-datatable';

@Component({
  selector: 'skr-role-permission',
  templateUrl: './role-permission.component.html',
  styleUrls: ['./role-permission.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RolePermissionComponent implements OnInit {

  roleId: number = null;

  role: RoleModel = null;
  permissions: Array<any> = [];

  loading = {
    init: true,
    permissions: false,
    save: false,
  };
  error = null;

  sortType = SortType;

  constructor(
    private authService: AuthService,
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
  ) {
  }

  ngOnInit(): void {
    this.route.params
      .subscribe(params => {
        this.roleId = +params.id;

        this.roleGet();
      });
  }

  roleGet(): void {
    this.loading.init = true;
    this.authService.getRole(this.roleId)
      .subscribe(res => {
        if (res.status) {
          this.role = res.data;

          this.rolePermissionGet();
        } else {
          this.toastr.danger(res.message, code.error.error);
        }

        this.loading.init = false;
        this.ref.markForCheck();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.init = false;
        this.ref.markForCheck();
      });
  }

  rolePermissionGet(): void {
    this.loading.permissions = true;
    this.authService.rolePermissionGet(this.roleId)
      .subscribe(res => {
        if (res.status) {
          this.permissions = res.data;
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.permissions = false;
        this.ref.markForCheck();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.permissions = false;
        this.ref.markForCheck();
      });
  }

  rolePermissionActive(permission: { permission_id, active }): void {
    this.loading.permissions = true;
    this.authService.rolePermissionUpdate(this.roleId, {
      permission_id: permission.permission_id,
      active: !permission.active,
    })
      .subscribe(res => {
        if (res.status) {
          this.permissions = res.data;
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.permissions = false;
        this.ref.markForCheck();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.permissions = false;
        this.ref.markForCheck();
      });
  }

  tablePermissionActivated(row) {
    if (row.active) {
      return 'bg-success cursor-pointer';
    }

    return 'cursor-pointer';
  }

  onActivate(event) {
    if (event.type === 'click') {
      this.rolePermissionActive(event.row);
    }
  }

}
