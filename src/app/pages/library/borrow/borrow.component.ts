import {Component, OnInit, ChangeDetectionStrategy, Input, ChangeDetectorRef} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {LibraryService} from '../../../@core/api/library.service';
import {AuthService} from '../../../@core/api/auth.service';
import {code} from '../../../@core/data/code';
import {Me} from '../../../@core/data/me';
import {LibraryBorrow} from '../../../@core/data/library-borrow';
import {ApiModel} from '../../../@core/data/api';
import swal from 'sweetalert2';
import {LibraryCollectionModel} from '../../../@core/data/library-collection';
import {TranslateService} from '@ngx-translate/core';
import {PERMISSION_LIBRARY_BORROW_ADD, PERMISSION_LIBRARY_BORROW_VIEW} from '../../../@core/data/permissions';

@Component({
  selector: 'skr-borrow-1',
  templateUrl: './borrow.component.html',
  styleUrls: ['./borrow.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BorrowComponent implements OnInit {

  borrowForm: FormGroup;
  me: Me;
  collectionDetail: LibraryBorrow;

  permissions = {
    add: PERMISSION_LIBRARY_BORROW_ADD,
    view: PERMISSION_LIBRARY_BORROW_VIEW,
  };

  loading = {
    getCollections: false,
    getCollectionDetail: false,
    borrow: false,
  };

  subscriber = {
    getCollections: null,
    getCollectionDetail: null,
  };

  userId = null;
  error = null;
  collectionId = null;

  selectedItem = null;
  collectionItems = [];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private libraryService: LibraryService,
    public authService: AuthService,
    private translate: TranslateService,
  ) {
  }

  ngOnInit(): void {
    this.initForm();
    this.getMember();
  }

  initForm(): void {
    this.borrowForm = new FormGroup({
      user_id: new FormControl(null),
      username: new FormControl(null),
      school_location_id: new FormControl(null, Validators.required),
      borrow_collections: new FormArray([]),
    });

    const borrow_collections = this.onGetCollections();
    borrow_collections.push(this.onPushCollections());
  }

  getMember() {
    this.authService.check()
      .subscribe(res => {
        if (res.status) {
          this.me = res.data;
          this.userId = +this.me.user_id;
        }
      }, error => {
        throw Error(error);
      });
  }

  onChangeUser(item): void {
    this.borrowForm.controls['user_id'].setValue(item ? item.user_id : null);
    this.borrowForm.controls['username'].setValue(item ? item.username : null);
    this.borrowForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);

    if (this.borrowForm.get('user_id').value) {
      this.getLibraryCollections(this.borrowForm.get('user_id').value);
    }

    this.ref.detectChanges();
  }

  getLibraryCollections(userId): void {
    this.loading.getCollections = true;
    if (this.subscriber.getCollections) {
      this.subscriber.getCollections.unsubscribe();
    }

    this.subscriber.getCollections = this.libraryService.borrowList(userId).subscribe(res => {
      if (res.status) {
        this.collectionItems = res.data;
      } else {
        this.toastr.danger(res.message, code.error.error);
      }
      this.loading.getCollections = false;
      this.ref.detectChanges();
    }, err => {
      this.loading.getCollections = false;
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.ref.detectChanges();
    });
  }

  getLibraryCollectionDetail(collectionId, collectionIndex): void {
    this.loading.getCollectionDetail = true;
    if (this.subscriber.getCollectionDetail) {
      this.subscriber.getCollectionDetail.unsubscribe();
    }

    if (collectionId === -1) {
      this.borrowForm.get('borrow_collections').value[collectionIndex].bid = null;
      this.borrowForm.get('borrow_collections').value[collectionIndex].collection_series_title = null;
      this.borrowForm.get('borrow_collections').value[collectionIndex].collection_title = null;
      this.borrowForm.get('borrow_collections').value[collectionIndex].author_main = null;
      this.borrowForm.get('borrow_collections').value[collectionIndex].author_additional = null;
      this.borrowForm.get('borrow_collections').value[collectionIndex].format_name = null;
      this.borrowForm.get('borrow_collections').value[collectionIndex].school_level_id = null;
      this.borrowForm.get('borrow_collections').value[collectionIndex].school_level_name = null;

      this.ref.detectChanges();
    } else {
      this.subscriber.getCollectionDetail = this.libraryService.borrowDetail(collectionId).subscribe((res: ApiModel<LibraryBorrow>) => {
        if (res.status) {
          this.collectionDetail = res.data;
          this.borrowForm.get('borrow_collections').value[collectionIndex].bid = this.collectionDetail.bid;
          this.borrowForm.get('borrow_collections').value[collectionIndex].collection_series_title = this.collectionDetail.collection_series_title;
          this.borrowForm.get('borrow_collections').value[collectionIndex].collection_title = this.collectionDetail.collection_title;
          this.borrowForm.get('borrow_collections').value[collectionIndex].author_main = this.collectionDetail.author_main;
          this.borrowForm.get('borrow_collections').value[collectionIndex].author_additional = this.collectionDetail.author_additional;
          this.borrowForm.get('borrow_collections').value[collectionIndex].format_name = this.collectionDetail.format_name;
          this.borrowForm.get('borrow_collections').value[collectionIndex].school_level_id = this.collectionDetail.school_level_id;
          this.borrowForm.get('borrow_collections').value[collectionIndex].school_level_name = this.collectionDetail.school_level_name;
        } else {
          this.error = res.message;
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.getCollectionDetail = false;
        this.ref.detectChanges();
      }, err => {
        this.loading.getCollectionDetail = false;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      });
    }
  }

  onChangeAsset(item, collectionIndex: number) {
    this.collectionId = (item ? item.collection_id : -1);
    this.getLibraryCollectionDetail(this.collectionId, collectionIndex);

    this.ref.detectChanges();
  }

  onGetCollections(): FormArray {
    return this.borrowForm.get('borrow_collections') as FormArray;
  }

  onPushCollections(): FormGroup {
    return new FormGroup({
      bid: new FormControl(null),
      collection_series_title: new FormControl(null),
      collection_title: new FormControl(null),
      author_main: new FormControl(null),
      author_additional: new FormControl(null),
      format_name: new FormControl(null),
      school_level_id: new FormControl(null),
      school_level_name: new FormControl(null),
    });
  }

  onClickAddCollectionRow(): void {
    this.onGetCollections().push(this.onPushCollections());
  }

  onClickRemoveCollectionRow(borrowCollectionIndex: number): void {
    this.onGetCollections().removeAt(borrowCollectionIndex);
  }

  onClickBorrow(): void {
    this.loading.borrow = true;
    // console.log(this.borrowForm.value);
    // this.translate.get('').subscribe(text => {
    //   console.log(text);
    // });

    this.translate.get('other.library_data.library_borrow').subscribe(text => {
      swal.fire({
        title: text.confirmation,
        text: text.borrow_confirmation,
        icon: 'warning',
        showCancelButton: true,
      }).then((result) => {
        if (result.value) {
          this.libraryService.borrowAdd(this.borrowForm.value).subscribe((response: ApiModel<LibraryBorrow>) => {
            if (response.status) {
              swal.fire({
                title: text.success,
                html: text.collection_borrowed,
                icon: 'success',
              });
            } else {
              this.loading.borrow = false;
              this.toastr.danger(response.message, code.error.error);
              this.ref.detectChanges();
            }
            this.loading.borrow = false;
            this.ref.detectChanges();
          }, (error) => {
            this.toastr.danger(code.error.internal_server_error, code.error.error);
            this.loading.borrow = false;
            this.ref.detectChanges();
          });
        } else {
          this.loading.borrow = false;
          this.ref.detectChanges();
        }
      });
    });
  }
}
