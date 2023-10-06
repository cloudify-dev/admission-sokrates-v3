import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  Input,
  Output,
  EventEmitter,
  ChangeDetectorRef, SimpleChanges, OnChanges,
} from '@angular/core';
import {AuthService} from '../../api/auth.service';
import {code} from '../../data/code';
import {NbToastrService} from '@nebular/theme';

@Component({
  selector: 'skr-select-library-role',
  templateUrl: './select-library-role.component.html',
  styleUrls: ['./select-library-role.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectLibraryRoleComponent implements OnInit, OnChanges {

  @Input()
  isDisabled = false;

  @Output()
  libraryRoleChange = new EventEmitter();

  subscriber = {
    getLibraryRoles: null,
  };

  loading = false;
  item = null;
  items = null;

  constructor(
    private toastr: NbToastrService,
    private authService: AuthService,
    private ref: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.getLibraryRoles();
  }

  getLibraryRoles(): void {
    this.loading = true;
    if (this.subscriber.getLibraryRoles) {
      this.subscriber.getLibraryRoles.unsubscribe();
    }

    this.subscriber.getLibraryRoles = this.authService.getLibraryRoles()
      .subscribe(res => {
        if (res.status) {
          this.items = res.data;
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading = false;
        this.ref.detectChanges();
        }, err => {
          this.loading = false;
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
      });
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.item = null;
    this.items = null;

    if (changes.isDisabled) {
      this.getLibraryRoles();
    }
  }

  onChangeLibraryRole(item): void {
    this.libraryRoleChange.emit(item);
  }

}
