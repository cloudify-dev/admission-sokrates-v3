import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {AuthService} from '../../../../@core/api/auth.service';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-role-add',
  templateUrl: './role-add.component.html',
  styleUrls: ['./role-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RoleAddComponent implements OnInit {

  form: FormGroup;
  isLoading = false;

  observable = {
    save: null,
  };

  constructor(
    private authService: AuthService,
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
  ) {
    this.form = new FormGroup({
      'role_name': new FormControl(null, Validators.required),
      'role_description': new FormControl(null),
    });
  }

  ngOnInit(): void {
  }

  onCancel() {
    this.router.navigate(['../'], {relativeTo: this.route});
  }

  submit() {
    if (this.form.invalid) {
      return;
    }

    if (this.observable.save && !this.observable.save.closed) {
      return;
    }

    this.observable.save = null;
    this.isLoading = true;
    this.observable.save = this.authService.createRole(this.form.value)
      .subscribe(res => {
        if (res.status) {
          this.onCancel();
        } else {
          this.toastr.danger(res.message, code.error.error);
          this.isLoading = false;
          this.ref.detectChanges();
        }
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.isLoading = false;
        this.ref.detectChanges();
      });
  }

}
