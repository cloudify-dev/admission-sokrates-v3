import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {code} from '../../../../../@core/data/code';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {StoreService} from '../../../../../@core/api/store.service';
import {FormControl} from '@angular/forms';
import {AuthService} from '../../../../../@core/api/auth.service';
import {StudentService} from '../../../../../@core/api/student.service';
import {ApiModel} from '../../../../../@core/data/api';

@Component({
  selector: 'skr-school-store-uniform',
  templateUrl: './school-store-uniform.component.html',
  styleUrls: ['./school-store-uniform.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchoolStoreUniformComponent implements OnInit {

  search = new FormControl(null);
  error = null;

  parentUuid = null;
  children = null;

  rows = [];
  cache = {};

  subscriber: any;

  loading = {
    get_list: false,
    submit: false,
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

  ngOnInit() {
    this.getParent();
  }

  getUniforms(): void {

    this.loading.get_list = true;

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.subscriber = this.storeService.getSchoolStoreUniformList(this.children)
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
        this.getUniforms();
      }
    }, error => {
      throw Error(error);
    });
  }

  onClickUniformSize(i, j) {
    this.rows[i].uniform_sizes[j].chosen = !this.rows[i].uniform_sizes[j].chosen;
    for (let k = 0; k < this.rows[i].uniform_sizes.length; k++) {
      if (this.rows[i].uniform_sizes[k].size !== this.rows[i].uniform_sizes[j].size) {
        this.rows[i].uniform_sizes[k].chosen = false;
      }
    }

    if (this.rows[i].uniform_sizes[j].chosen) {
      this.rows[i].size = this.rows[i].uniform_sizes[j].size;
    } else {
      this.rows[i].size = null;
    }
  }

  addToCart(i) {
    this.loading.submit = true;
    this.storeService.addUniformtoCart({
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
