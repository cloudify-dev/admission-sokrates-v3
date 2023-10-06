import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {AuthService} from '../../../../@core/api/auth.service';
import {StudentService} from '../../../../@core/api/student.service';

@Component({
  selector: 'skr-school-store-product',
  templateUrl: './school-store-product.component.html',
  styleUrls: ['./school-store-product.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchoolStoreProductComponent implements OnInit {

  parentUuid = null;
  children = null;

  constructor(
    private authService: AuthService,
    private studentService: StudentService,
    private ref: ChangeDetectorRef,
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
        this.ref.detectChanges();
      }
    }, error => {
      throw Error(error);
    });
  }
}
