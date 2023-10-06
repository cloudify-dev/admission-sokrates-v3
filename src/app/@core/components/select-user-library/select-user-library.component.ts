import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Input,
  Output,
  EventEmitter, SimpleChanges, OnChanges,
} from '@angular/core';
import {NbToastrService} from '@nebular/theme';
import {AuthService} from '../../api/auth.service';
import {code} from '../../data/code';

@Component({
  selector: 'skr-select-user-library',
  templateUrl: './select-user-library.component.html',
  styleUrls: ['./select-user-library.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectUserLibraryComponent implements OnInit, OnChanges {

  @Input()
  isDisabled = false;

  @Input()
  userId = null;

  @Output()
  userChange = new EventEmitter();

  subscriber = {
    getUsers: null,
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
    this.getUsers();
  }

  getUsers(): void {
    this.loading = true;
    if (this.subscriber.getUsers) {
      this.subscriber.getUsers.unsubscribe();
    }

    if (this.userId) {
      this.subscriber.getUsers = this.authService.getUsersForLibrary(this.userId)
        .subscribe(res => {
          if (res.status) {
            this.items = res.data;
            if (this.userId) {
              this.item = this.items.find(i => +i.user_id === +this.userId);
            }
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
    } else {
      this.loading = false;
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.item = null;
    this.items = null;

    if (changes.userId || changes.isDisabled) {
      this.getUsers();
    }
  }

  onChangeUser(item): void {
    this.userChange.emit(item);
  }

}
