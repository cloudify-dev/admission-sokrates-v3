import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {AuthService} from '../../../../@core/api/auth.service';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChangePasswordComponent implements OnInit {

  form: FormGroup;
  shown = {
    current_password: false,
    new_password: false,
    new_password_confirmation: false,
  };

  loading = false;
  error = null;
  success = null;

  constructor(
    private ref: ChangeDetectorRef,
    private authService: AuthService,
  ) {
    this.form = new FormGroup({
      current_password: new FormControl(null, [
        Validators.required,
      ]),
      new_password: new FormControl(null, [
        Validators.required,
        this.passwordOldSame.bind(this),
        Validators.minLength(7),
      ]),
      new_password_confirmation: new FormControl(null, [
        Validators.required,
        this.passwordMatcher.bind(this),
      ]),
    });
  }

  ngOnInit(): void {
  }

  // confirm new password validator
  private passwordOldSame(control: FormControl): { [s: string]: boolean } {
    if (
      this.form &&
      (control.value === this.form.controls.current_password.value)
    ) {
      return {
        passwordOldSame: true,
      };
    }
    return null;
  }

  // confirm new password validator
  private passwordMatcher(control: FormControl): { [s: string]: boolean } {
    if (
      this.form &&
      (control.value !== this.form.controls.new_password.value)
    ) {
      return {
        passwordNotMatch: true,
      };
    }
    return null;
  }

  onSubmit() {
    if (this.form.invalid) {
      return;
    }

    this.loading = true;
    this.ref.detectChanges();


    this.authService
      .changePassword(this.form.value)
      .subscribe(
        res => {
          if (res.status) {
            this.success = code.success.password_changed;
            this.authService.logout();
          } else {
            this.error = res.message;
          }
          this.loading = false;
          this.ref.detectChanges();
        }, err => {
          this.error = code.error.internal_server_error;
          this.loading = false;
          this.ref.detectChanges();
        },
      );
  }

}
