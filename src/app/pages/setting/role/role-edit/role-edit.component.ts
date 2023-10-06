import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {AuthService} from '../../../../@core/api/auth.service';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-role-edit',
  templateUrl: './role-edit.component.html',
  styleUrls: ['./role-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RoleEditComponent implements OnInit {

  form: FormGroup;
  loading = {
    init: true,
    save: false,
  };
  error = null;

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
      'role_id': new FormControl(null, Validators.required),
      'role_name': new FormControl(null, Validators.required),
      'role_description': new FormControl(null),
    });
  }

  ngOnInit(): void {

    this.route.params
      .subscribe(params => {
        this.form.get('role_id').patchValue(+params.id);
        this.getRole();
      });
  }

  getRole() {
    this.authService.getRole(this.form.get('role_id').value)
      .subscribe(res => {
        if (res.status) {

          this.form.get('role_name').patchValue(res.data.role_name);
          this.form.get('role_description').patchValue(res.data.role_description);
          this.form.markAsPristine();
        } else {
          this.error = res.message;
          this.toastr.danger(res.message, code.error.error);
        }

        this.loading.init = false;

        this.ref.detectChanges();
      }, err => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.init = false;
        this.ref.detectChanges();
      });
  }

  onCancel() {
    this.router.navigate(['.'], {relativeTo: this.route.parent});
  }

  submit() {
    if (this.form.invalid) {
      return;
    }

    if (this.observable.save && !this.observable.save.closed) {
      return;
    }

    this.observable.save = null;
    this.loading.save = true;
    this.observable.save = this.authService.updateRole(this.form.value)
      .subscribe(res => {
        if (res.status) {
          this.onCancel();
        } else {
          this.toastr.danger(res.message, code.error.error);
          this.loading.save = false;
          this.ref.detectChanges();
        }
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.save = false;
        this.ref.detectChanges();
      });
  }

}
