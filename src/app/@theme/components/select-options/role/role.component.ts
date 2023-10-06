import { AuthService } from '../../../../@core/api/auth.service';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import {NbToastrService} from '@nebular/theme';
import {LocalStorageService} from '../../../../@core/utils/local-storage.service';
import {code} from '../../../../@core/data/code';
import { PageParam } from '../../../../@core/data/page';

@Component({
  selector: 'skr-select-role',
  templateUrl: './role.component.html',
  styleUrls: ['./role.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RoleComponent implements OnInit {

  loading = false;

  @Input()
  shape = 'Rectangle';

  @Input()
  size = 'medium';

  @Input()
  placeholder = 'Select Role';

  @Input()
  isDisabled = false;

  @Output()
  rolesChanged = new EventEmitter();

  @Output()
  open = new EventEmitter<any>();

  selectedItem = null;
  container = null;
  items = [];
  subscriber: any;
  text = false;

  constructor(
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private localStorageService: LocalStorageService,
    private authService: AuthService,
  ) { }

  ngOnInit(): void {
    this.getRoles();
  }

  onChangeSelected(item): void {
    if (!this.selectedItem) {
      this.selectedItem = null;
      this.rolesChanged.emit(null);
      return;
    }

    this.rolesChanged.emit(item);
  }

  getRoles(): void {
    if (this.isDisabled) {
      return;
    }

    this.loading = true;

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.subscriber =
      this
        .authService
        .getRoles({
          ...PageParam.encode({
            size: 100,
            offset: 0,
            sorts: [],
          }),
        })
        .subscribe(response => {
          if (response.status) {
            this.items = response.data;
          } else {
            this.toastr.danger(response.message, code.error.error);
          }
          this.loading = false;
          this.ref.detectChanges();
        }, error => {
          this.loading = false;
          this.ref.detectChanges();
          this.toastr.danger(code.error.internal_server_error, code.error.error);
        });
  }

}
