import {ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {AuthService} from '../../../@core/api/auth.service';
import {RoleModel} from '../../../@core/data/roles';

@Component({
  selector: 'skr-select-role',
  templateUrl: './select-role.component.html',
  styleUrls: ['./select-role.component.scss'],
})
export class SelectRoleComponent implements OnInit {

  items: Array<RoleModel> = [];

  all = false;
  loading = false;

  @Input()
  role_id = null;

  @Output()
  roleChanged = new EventEmitter();

  constructor(
    private authService: AuthService,
    private ref: ChangeDetectorRef,
  ) {
  }

  ngOnInit(): void {

    this.getRoles();
  }

  onChangeSelected() {
  }

  getRoles() {
    this.loading = true;
    this.items = [];
    this.authService.getRoles({
      size: 100,
      offset: 0,
    }, true)
      .subscribe(res => {
        if (res.status) {
          this.items = res.data;
        } else {
        }
        this.loading = false;
        this.ref.detectChanges();
      }, err => {
        this.loading = false;
        this.ref.detectChanges();
      });
  }

}
