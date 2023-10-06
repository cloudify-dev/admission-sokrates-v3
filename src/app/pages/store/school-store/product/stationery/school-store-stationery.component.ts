import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {code} from '../../../../../@core/data/code';
import {FormControl} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {StoreService} from '../../../../../@core/api/store.service';
import {AuthService} from '../../../../../@core/api/auth.service';
import {StudentService} from '../../../../../@core/api/student.service';
import {ApiModel} from '../../../../../@core/data/api';

@Component({
  selector: 'skr-school-store-stationery',
  templateUrl: './school-store-stationery.component.html',
  styleUrls: ['./school-store-stationery.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchoolStoreStationeryComponent implements OnInit {

  search = new FormControl(null);
  error = null;

  parentUuid = null;
  children = null;

  rows = [];
  cache = {};

  subscriber: any;

  loading = {
    submit: false,
    get_list: false,
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private storeService: StoreService,
    private ref: ChangeDetectorRef,
    private authService: AuthService,
    private studentService: StudentService,
  ) {}

  ngOnInit(): void {
    this.getParent();
  }

  getParent() {
    this.authService.check()
      .subscribe(res => {
        if (res.status) {
          this.parentUuid = res.data.user_uuid;
          this.getChildren();
        }
      }, error => {
        throw Error(error);
      });
  }

  getChildren() {
    this.studentService.studentFromParent(
      {
        parent_uuid: this.parentUuid,
      },
    ).subscribe(res => {
      if (res.status) {
        this.children = res.data;
        this.getStationery();
      }
    }, error => {
      throw Error(error);
    });
  }

  getStationery(): void {

    this.loading.get_list = true;

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.subscriber = this.storeService.getSchoolStoreStationeryList(this.children)
      .subscribe(response => {
        if (response.status) {
          this.rows = response.data;
        } else {
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading.get_list = false;
        this.ref.detectChanges();
      }, error => {
        this.loading.get_list = false;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      });
  }

  addToCart(i) {
    this.loading.submit = true;
    this.storeService.addStationerytoCart({
      body: this.rows[i],
      studentId: this.children,
    }).subscribe((response: ApiModel<any>) => {
      if (response.status) {
        this.toastr.success('added to cart');
      } else {
        this.toastr.danger(response.message, code.error.error);
      }
      this.loading.submit = false;
    }, (error) => {
      this.toastr.danger(code.error.internal_server_error, code.error.error);
      this.loading.submit = false;
    });
  }
}
