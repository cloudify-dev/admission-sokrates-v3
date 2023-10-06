import {Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import {LibraryService} from '../../../../@core/api/library.service';
import {ApiModel} from '../../../../@core/data/api';
import {code} from '../../../../@core/data/code';
import {NbToastrService} from '@nebular/theme';
import {ActivatedRoute, Router} from '@angular/router';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {StudentDataService} from '../../../../@core/api/student-data.service';
import {LibraryCollectionModel} from '../../../../@core/data/library-collection';
import {AuthService} from '../../../../@core/api/auth.service';
import {Me} from '../../../../@core/data/me';

@Component({
  selector: 'skr-return-list',
  templateUrl: './return-list.component.html',
  styleUrls: ['./return-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReturnListComponent implements OnInit {
  disabled = true;
  data = [
    {
      name: 'member',
      label: 'Return By ID',
    },
    {
      name: 'collection',
      label: 'Return By Collection',
    },
  ];

  returnCollections = [];
  returnListFiltered = [];
  currCollection = null;
  currUser = null;
  returnParameter = null;
  me: Me = null;
  userId: number = null;
  users = null;
  user = null;

  returnLoading = {
    get_library_collection: false,
    get_user_List: false,
    get_return_list: false,
    get_return_collection: false,
  };
  returnSubscriber = {
    get_library_collection: null,
    get_user_List: null,
    get_return_list: null,
  };

  constructor(
    private toast: NbToastrService,
    private router: Router,
    private route: ActivatedRoute,
    private modal: NgbModal,
    private libraryService: LibraryService,
    private studentDataService: StudentDataService,
    private ref: ChangeDetectorRef,
    private authService: AuthService,
  ) { }

  ngOnInit(): void {
    this.getCurrAccountData();
    this.getCollections();
  }

  getCurrAccountData() {
    this.authService.check()
      .subscribe(res => {
        if (res.status) {
          this.me = res.data;
          this.userId = +this.me.user_id;
          this.getUsers();
        }
      }, error => {
        throw Error(error);
      });
  }

  getUsers(): void {
    this.returnLoading.get_user_List = true;
    if (this.returnSubscriber.get_user_List) {
      this.returnSubscriber.get_user_List.unsubscribe();
    }

    if (this.userId) {
      this.returnSubscriber.get_user_List = this.authService.getUsersForLibrary(this.userId)
        .subscribe(res => {
          if (res.status) {
            this.users = res.data;
            this.users.map(e => {
              e.user_label = e.user_id + ' - ' + e.username;
            });
            if (this.userId) {
              this.user = this.users.find(i => +i.user_id === +this.userId);
            }
          } else {
            this.toast.danger(res.message, code.error.error);
          }
          this.returnLoading.get_user_List = false;
          this.ref.detectChanges();
        }, () => {
          this.returnLoading.get_user_List = false;
          this.toast.danger(code.error.internal_server_error, code.error.error);
          this.ref.detectChanges();
        });
    } else {
      this.returnLoading.get_user_List = false;
    }
  }

  onChangeReturnType(item): void {
    if (item != null && item.name === 'collection') {
      document.getElementById('inputCollectionLabel').hidden = false;
      document.getElementById('input-collection').hidden = false;

      document.getElementById('inputMemberLabel').hidden = true;
      document.getElementById('input-member').hidden = true;

      document.getElementById('table-detail').hidden = true;
    } else if (item != null && item.name === 'member') {
      document.getElementById('inputCollectionLabel').hidden = true;
      document.getElementById('input-collection').hidden = true;

      document.getElementById('inputMemberLabel').hidden = false;
      document.getElementById('input-member').hidden = false;

      document.getElementById('table-detail').hidden = true;

      this.onChangeCollection(null);
    } else {
      document.getElementById('inputCollectionLabel').hidden = true;
      document.getElementById('input-collection').hidden = true;

      document.getElementById('inputMemberLabel').hidden = true;
      document.getElementById('input-member').hidden = true;

      this.onChangeUser(null);
    }
    this.ref.detectChanges();
  }

  onChangeCollection(item): void {
    this.currCollection = item ? item : null;
    if (item != null) {
      document.getElementById('collection-detail').hidden = false;
      document.getElementById('table-detail').hidden = false;
      this.returnParameter = {
        collection_id : this.currCollection.collection_id,
        user_id : null,
      };
      this.getReturns();
    } else {
      document.getElementById('collection-detail').hidden = true;
    }
    this.ref.detectChanges();
  }

  onChangeUser(item): void {
    if ( item != null) {
      document.getElementById('member-detail').hidden = false;
      document.getElementById('table-detail').hidden = false;
      this.currUser = item;
      this.returnParameter = {
        collection_id: null,
        user_id: this.currUser.user_id,
      };
      this.getReturns();
    } else {
      document.getElementById('member-detail').hidden = true;
    }
    this.ref.detectChanges();
  }

  getReturns(): void {
    this.returnLoading.get_return_list = true;
    if (this.returnSubscriber.get_return_list) {
      this.returnSubscriber.get_return_list.unsubscribe();
    }
    this.returnSubscriber.get_return_list = this.libraryService.returnList(this.returnParameter).subscribe(
      (responses: ApiModel<any[]>): void => {
        if (responses.status) {
          this.returnListFiltered = responses.data;
        } else {
          this.toast.danger(responses.message, code.error.error);
        }
        this.returnLoading.get_return_list = false;
        this.ref.detectChanges();
      },
      (): void => {
        this.toast.danger(code.error.internal_server_error, code.error.error);
        this.returnLoading.get_return_list = false;
        this.ref.detectChanges();
      },
    );
  }

  getCollections(): void {
    this.returnLoading.get_library_collection = true;
    if (this.returnSubscriber.get_library_collection) {
      this.returnSubscriber.get_library_collection.unsubscribe();
    }
    this.returnSubscriber.get_library_collection = this.libraryService.collectionList(null).subscribe(
      (responses: ApiModel<LibraryCollectionModel[]>): void => {
        if (responses.status) {
          this.returnCollections = responses.data;
          this.returnCollections.map(e => {
            e.collection_label = e.collection_title + ' - ' + e.author_main;
          });
        } else {
          this.toast.danger(responses.message, code.error.error);
        }
        this.returnLoading.get_library_collection = false;
        this.ref.detectChanges();
      },
      (): void => {
        this.toast.danger(code.error.internal_server_error, code.error.error);
        this.returnLoading.get_library_collection = false;
        this.ref.detectChanges();
      },
    );
  }

  onReturn(value: any) {
    return null;
  }
}
